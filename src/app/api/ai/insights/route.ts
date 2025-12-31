import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    // Get user's portfolio for AI analysis
    const portfolio = await db.portfolio.findFirst({
      where: { userId },
      include: {
        assets: true,
        user: {
          include: {
            goals: true
          }
        }
      }
    })

    if (!portfolio) {
      return NextResponse.json(
        { error: 'Portfolio not found' },
        { status: 404 }
      )
    }

    const insights = []

    // Risk Analysis
    const totalValue = portfolio.assets.reduce((sum, asset) => sum + asset.currentValue, 0)
    const cryptoValue = portfolio.assets
      .filter(asset => asset.assetType === 'CRYPTO')
      .reduce((sum, asset) => sum + asset.currentValue, 0)
    const cryptoPercentage = totalValue > 0 ? (cryptoValue / totalValue) * 100 : 0

    if (cryptoPercentage > 5) {
      insights.push({
        type: 'RISK_ALERT',
        title: 'High Crypto Exposure',
        description: `Your crypto allocation (${cryptoPercentage.toFixed(1)}%) exceeds recommended limit for your risk profile. Consider reducing by ${(cryptoPercentage - 5).toFixed(1)}%.`,
        priority: 'HIGH',
        metadata: { cryptoPercentage, recommendedReduction: cryptoPercentage - 5 }
      })
    }

    // Tax Optimization
    const equityValue = portfolio.assets
      .filter(asset => ['EQUITY_MUTUAL_FUND', 'STOCK'].includes(asset.assetType))
      .reduce((sum, asset) => sum + asset.currentValue, 0)

    if (equityValue > 0) {
      insights.push({
        type: 'TAX_OPTIMIZATION',
        title: 'Tax Saving Opportunity',
        description: 'You can save ₹46,800 in taxes by investing ₹1.5L in ELSS funds under Section 80C.',
        priority: 'MEDIUM',
        metadata: { potentialSavings: 46800, investmentNeeded: 150000 }
      })
    }

    // Goal Tracking
    const activeGoals = portfolio.user.goals.filter(goal => goal.status === 'ACTIVE')
    const retirementGoal = activeGoals.find(goal => 
      goal.name.toLowerCase().includes('retirement')
    )

    if (retirementGoal) {
      const progress = (retirementGoal.currentAmount / retirementGoal.targetAmount) * 100
      const yearsToGoal = (new Date(retirementGoal.targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 365)
      
      if (progress < 50 && yearsToGoal < 15) {
        const additionalMonthlySIP = (retirementGoal.targetAmount - retirementGoal.currentAmount) / (yearsToGoal * 12)
        insights.push({
          type: 'GOAL_TRACKING',
          title: 'Retirement Goal Progress',
          description: `Increase monthly SIP by ₹${Math.round(additionalMonthlySIP).toLocaleString('en-IN')} to achieve retirement goal with 90% probability.`,
          priority: 'MEDIUM',
          metadata: { goalId: retirementGoal.id, additionalSIP: Math.round(additionalMonthlySIP) }
        })
      }
    }

    // Portfolio Rebalancing
    const assetAllocation = portfolio.assets.reduce((acc, asset) => {
      const type = asset.assetType
      if (!acc[type]) acc[type] = 0
      acc[type] += asset.currentValue
      return acc
    }, {} as Record<string, number>)

    const equityPercentage = totalValue > 0 ? 
      ((assetAllocation['EQUITY_MUTUAL_FUND'] || 0) + (assetAllocation['STOCK'] || 0)) / totalValue * 100 : 0

    if (equityPercentage > 70) {
      insights.push({
        type: 'PORTFOLIO_REBALANCE',
        title: 'Portfolio Rebalancing Needed',
        description: `Your equity allocation (${equityPercentage.toFixed(1)}%) is high. Consider rebalancing to maintain optimal risk-return profile.`,
        priority: 'MEDIUM',
        metadata: { equityPercentage, recommendedEquity: 65 }
      })
    }

    // Market Opportunities (mock data for demo)
    insights.push({
      type: 'OPPORTUNITY',
      title: 'Banking Sector Rally',
      description: 'Banking funds up 15% YTD - consider allocation for diversified equity exposure.',
      priority: 'LOW',
      metadata: { sector: 'Banking', ytdReturns: 15 }
    })

    return NextResponse.json({
      insights,
      portfolioMetrics: {
        totalValue,
        riskScore: portfolio.riskScore || 50,
        assetAllocation: Object.entries(assetAllocation).reduce((acc, [type, value]) => {
          acc[type] = totalValue > 0 ? (value / totalValue) * 100 : 0
          return acc
        }, {} as Record<string, number>)
      }
    })

  } catch (error) {
    console.error('AI insights error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
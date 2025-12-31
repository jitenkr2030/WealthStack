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

    // Get user's portfolio with assets
    const portfolio = await db.portfolio.findFirst({
      where: { userId },
      include: {
        assets: {
          include: {
            transactions: {
              orderBy: { date: 'desc' },
              take: 10
            }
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

    // Calculate portfolio metrics
    const totalValue = portfolio.assets.reduce((sum, asset) => sum + asset.currentValue, 0)
    const totalInvested = portfolio.assets.reduce((sum, asset) => sum + (asset.avgCost * asset.quantity), 0)
    const totalReturns = totalValue - totalInvested
    const totalReturnsPercentage = totalInvested > 0 ? (totalReturns / totalInvested) * 100 : 0

    // Asset allocation by type
    const assetAllocation = portfolio.assets.reduce((acc, asset) => {
      const type = asset.assetType
      if (!acc[type]) {
        acc[type] = { value: 0, count: 0 }
      }
      acc[type].value += asset.currentValue
      acc[type].count += 1
      return acc
    }, {} as Record<string, { value: number; count: number }>)

    // Convert to percentages
    const assetAllocationPercentage = Object.entries(assetAllocation).reduce((acc, [type, data]) => {
      acc[type] = totalValue > 0 ? (data.value / totalValue) * 100 : 0
      return acc
    }, {} as Record<string, number>)

    // Risk score calculation (simplified)
    const riskScores = {
      FIXED_DEPOSIT: 10,
      BOND: 15,
      DEBT_MUTUAL_FUND: 25,
      EQUITY_MUTUAL_FUND: 60,
      STOCK: 75,
      CRYPTO: 90,
      ETF: 55,
      REIT: 45,
      GOLD: 30,
      NPS: 20,
      P2P_LENDING: 70
    }

    const riskScore = portfolio.assets.reduce((sum, asset) => {
      const assetRisk = riskScores[asset.assetType as keyof typeof riskScores] || 50
      const weight = totalValue > 0 ? asset.currentValue / totalValue : 0
      return sum + (assetRisk * weight)
    }, 0)

    return NextResponse.json({
      portfolio: {
        ...portfolio,
        totalValue,
        totalInvested,
        totalReturns,
        totalReturnsPercentage,
        riskScore: Math.round(riskScore),
        assetAllocation: assetAllocationPercentage,
      }
    })

  } catch (error) {
    console.error('Portfolio fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, name } = body

    if (!userId || !name) {
      return NextResponse.json(
        { error: 'User ID and portfolio name are required' },
        { status: 400 }
      )
    }

    const portfolio = await db.portfolio.create({
      data: {
        userId,
        name,
        totalValue: 0,
        totalInvested: 0,
      }
    })

    return NextResponse.json({
      portfolio,
      message: 'Portfolio created successfully'
    })

  } catch (error) {
    console.error('Portfolio creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
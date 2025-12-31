import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { z } from 'zod'

const createGoalSchema = z.object({
  userId: z.string(),
  name: z.string().min(2),
  targetAmount: z.number().positive(),
  targetDate: z.string(),
  monthlyContribution: z.number().min(0),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
})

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

    const goals = await db.goal.findMany({
      where: { userId },
      include: {
        sips: true
      },
      orderBy: { priority: 'desc' }
    })

    // Calculate progress and success probability for each goal
    const goalsWithMetrics = goals.map(goal => {
      const progress = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0
      const remainingAmount = goal.targetAmount - goal.currentAmount
      const monthsRemaining = Math.max(0, 
        (new Date(goal.targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30)
      )
      
      // Simple success probability calculation
      const requiredMonthlySavings = monthsRemaining > 0 ? remainingAmount / monthsRemaining : 0
      const currentMonthlyContribution = goal.monthlyContribution + 
        goal.sips.reduce((sum, sip) => sum + sip.amount, 0)
      
      const successProbability = currentMonthlyContribution >= requiredMonthlySavings ? 85 : 
        currentMonthlyContribution > 0 ? Math.min(75, (currentMonthlyContribution / requiredMonthlySavings) * 100) : 25

      return {
        ...goal,
        progress: Math.round(progress),
        successProbability: Math.round(successProbability),
        remainingAmount,
        requiredMonthlySavings: Math.round(requiredMonthlySavings),
      }
    })

    return NextResponse.json({ goals: goalsWithMetrics })

  } catch (error) {
    console.error('Goals fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = createGoalSchema.parse(body)

    const goal = await db.goal.create({
      data: {
        userId: validatedData.userId,
        name: validatedData.name,
        targetAmount: validatedData.targetAmount,
        targetDate: new Date(validatedData.targetDate),
        monthlyContribution: validatedData.monthlyContribution,
        priority: validatedData.priority,
      }
    })

    return NextResponse.json({
      goal,
      message: 'Goal created successfully'
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input data', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Goal creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { z } from 'zod'

const registerSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  mobile: z.string().optional(),
  password: z.string().min(6),
  dateOfBirth: z.string().optional(),
  annualIncome: z.number().optional(),
  occupation: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = registerSchema.parse(body)

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email: validatedData.email }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      )
    }

    // Create new user
    const user = await db.user.create({
      data: {
        email: validatedData.email,
        name: validatedData.name,
        mobile: validatedData.mobile,
        dateOfBirth: validatedData.dateOfBirth ? new Date(validatedData.dateOfBirth) : null,
        annualIncome: validatedData.annualIncome,
        occupation: validatedData.occupation,
      },
      select: {
        id: true,
        email: true,
        name: true,
        kycStatus: true,
        riskProfile: true,
        createdAt: true,
      }
    })

    // Create default portfolio for new user
    const portfolio = await db.portfolio.create({
      data: {
        userId: user.id,
        name: 'My Portfolio',
        totalValue: 0,
        totalInvested: 0,
      }
    })

    return NextResponse.json({
      user,
      portfolio,
      message: 'User registered successfully'
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input data', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
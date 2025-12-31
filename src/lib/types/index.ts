export interface User {
  id: string
  email: string
  mobile?: string
  name: string
  avatar?: string
  dateOfBirth?: Date
  pan?: string
  aadhaar?: string
  kycStatus: KyCStatus
  riskProfile: RiskProfile
  userType: UserType
  annualIncome?: number
  occupation?: string
  createdAt: Date
  updatedAt: Date
}

export interface Portfolio {
  id: string
  userId: string
  name: string
  totalValue: number
  totalInvested: number
  xirr?: number
  riskScore?: number
  createdAt: Date
  updatedAt: Date
  assets?: Asset[]
}

export interface Asset {
  id: string
  portfolioId: string
  accountId?: string
  assetType: AssetType
  assetSubtype?: string
  name: string
  symbol?: string
  quantity: number
  avgCost: number
  currentPrice?: number
  currentValue: number
  currency: string
  exchange?: string
  lastUpdated?: Date
  createdAt: Date
  updatedAt: Date
  transactions?: Transaction[]
}

export interface Goal {
  id: string
  userId: string
  name: string
  targetAmount: number
  currentAmount: number
  targetDate: Date
  monthlyContribution: number
  priority: GoalPriority
  status: GoalStatus
  successProbability?: number
  createdAt: Date
  updatedAt: Date
  sips?: SIP[]
}

export interface SIP {
  id: string
  userId: string
  goalId?: string
  assetId?: string
  amount: number
  frequency: SIPFrequency
  dayOfMonth: number
  startDate: Date
  endDate?: Date
  isActive: boolean
  stepUpRate?: number
  createdAt: Date
  updatedAt: Date
}

export interface AIInsight {
  id: string
  userId: string
  type: InsightType
  title: string
  description: string
  priority: Priority
  actionTaken: boolean
  metadata?: string
  createdAt: Date
  expiresAt?: Date
}

export interface Transaction {
  id: string
  assetId: string
  type: TransactionType
  amount: number
  quantity?: number
  price?: number
  date: Date
  description?: string
  category?: string
  taxImplication?: TaxImplication
  createdAt: Date
}

// Enums
export enum KyCStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED'
}

export enum RiskProfile {
  CONSERVATIVE = 'CONSERVATIVE',
  MODERATE = 'MODERATE',
  AGGRESSIVE = 'AGGRESSIVE'
}

export enum UserType {
  RETAIL = 'RETAIL',
  HNI = 'HNI',
  NRI = 'NRI',
  FAMILY = 'FAMILY'
}

export enum AssetType {
  FIXED_DEPOSIT = 'FIXED_DEPOSIT',
  BOND = 'BOND',
  DEBT_MUTUAL_FUND = 'DEBT_MUTUAL_FUND',
  EQUITY_MUTUAL_FUND = 'EQUITY_MUTUAL_FUND',
  STOCK = 'STOCK',
  CRYPTO = 'CRYPTO',
  ETF = 'ETF',
  REIT = 'REIT',
  GOLD = 'GOLD',
  NPS = 'NPS',
  P2P_LENDING = 'P2P_LENDING'
}

export enum TransactionType {
  BUY = 'BUY',
  SELL = 'SELL',
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL',
  DIVIDEND = 'DIVIDEND',
  INTEREST = 'INTEREST',
  SIP_INVESTMENT = 'SIP_INVESTMENT'
}

export enum GoalPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum GoalStatus {
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  PAUSED = 'PAUSED',
  CANCELLED = 'CANCELLED'
}

export enum SIPFrequency {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
  QUARTERLY = 'QUARTERLY'
}

export enum InsightType {
  PORTFOLIO_REBALANCE = 'PORTFOLIO_REBALANCE',
  RISK_ALERT = 'RISK_ALERT',
  OPPORTUNITY = 'OPPORTUNITY',
  TAX_OPTIMIZATION = 'TAX_OPTIMIZATION',
  GOAL_TRACKING = 'GOAL_TRACKING'
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum TaxImplication {
  TAXABLE = 'TAXABLE',
  TAX_EXEMPT = 'TAX_EXEMPT',
  TAX_DEFERRED = 'TAX_DEFERRED'
}

// API Response Types
export interface PortfolioResponse {
  portfolio: Portfolio & {
    totalValue: number
    totalInvested: number
    totalReturns: number
    totalReturnsPercentage: number
    riskScore: number
    assetAllocation: Record<string, number>
  }
}

export interface GoalsResponse {
  goals: (Goal & {
    progress: number
    successProbability: number
    remainingAmount: number
    requiredMonthlySavings: number
  })[]
}

export interface AIInsightsResponse {
  insights: AIInsight[]
  portfolioMetrics: {
    totalValue: number
    riskScore: number
    assetAllocation: Record<string, number>
  }
}
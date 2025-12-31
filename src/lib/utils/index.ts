import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency = 'INR'): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatPercentage(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function calculateXIRR(investments: { amount: number; date: Date }[], currentValue: number): number {
  // Simplified XIRR calculation - in production, use proper financial library
  const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0)
  const days = Math.floor((Date.now() - investments[0]?.date.getTime()) / (1000 * 60 * 60 * 24))
  const years = days / 365.25
  
  if (years <= 0) return 0
  
  const totalReturns = currentValue - totalInvested
  return (Math.pow(currentValue / totalInvested, 1 / years) - 1) * 100
}

export function calculateRiskScore(assets: Array<{ assetType: string; value: number; totalValue: number }>): number {
  const riskScores: Record<string, number> = {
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

  return assets.reduce((score, asset) => {
    const assetRisk = riskScores[asset.assetType] || 50
    const weight = asset.totalValue > 0 ? asset.value / asset.totalValue : 0
    return score + (assetRisk * weight)
  }, 0)
}

export function getAssetTypeLabel(assetType: string): string {
  const labels: Record<string, string> = {
    FIXED_DEPOSIT: 'Fixed Deposit',
    BOND: 'Bond',
    DEBT_MUTUAL_FUND: 'Debt Mutual Fund',
    EQUITY_MUTUAL_FUND: 'Equity Mutual Fund',
    STOCK: 'Stock',
    CRYPTO: 'Cryptocurrency',
    ETF: 'ETF',
    REIT: 'REIT',
    GOLD: 'Gold',
    NPS: 'NPS',
    P2P_LENDING: 'P2P Lending'
  }
  
  return labels[assetType] || assetType
}

export function getRiskProfileLabel(riskProfile: string): string {
  const labels: Record<string, string> = {
    CONSERVATIVE: 'Conservative',
    MODERATE: 'Moderate',
    AGGRESSIVE: 'Aggressive'
  }
  
  return labels[riskProfile] || riskProfile
}

export function getGoalPriorityColor(priority: string): string {
  const colors: Record<string, string> = {
    LOW: 'bg-green-100 text-green-800',
    MEDIUM: 'bg-yellow-100 text-yellow-800',
    HIGH: 'bg-orange-100 text-orange-800',
    CRITICAL: 'bg-red-100 text-red-800'
  }
  
  return colors[priority] || 'bg-gray-100 text-gray-800'
}

export function getInsightTypeColor(type: string): string {
  const colors: Record<string, string> = {
    RISK_ALERT: 'bg-red-100 text-red-800',
    OPPORTUNITY: 'bg-green-100 text-green-800',
    TAX_OPTIMIZATION: 'bg-blue-100 text-blue-800',
    GOAL_TRACKING: 'bg-purple-100 text-purple-800',
    PORTFOLIO_REBALANCE: 'bg-orange-100 text-orange-800'
  }
  
  return colors[type] || 'bg-gray-100 text-gray-800'
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}
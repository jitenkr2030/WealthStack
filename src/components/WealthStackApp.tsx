'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import AuthForm from '@/components/auth/AuthForm'
import { 
  TrendingUp, 
  DollarSign, 
  Target, 
  Shield, 
  Plus,
  PieChart,
  Wallet,
  Brain,
  Bell,
  Settings,
  LogOut
} from 'lucide-react'

interface UserProfile {
  id: string
  email: string
  name: string
  kycStatus: string
  riskProfile: string
}

export default function WealthStackApp() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in (only on client side)
    const checkAuth = () => {
      try {
        if (typeof window !== 'undefined') {
          const savedUser = localStorage.getItem('wealthstack_user')
          if (savedUser) {
            const parsedUser = JSON.parse(savedUser)
            setUser(parsedUser)
          }
        }
      } catch (error) {
        console.error('Auth check error:', error)
      } finally {
        setIsLoading(false)
      }
    }

    // Small delay to ensure proper hydration
    const timer = setTimeout(checkAuth, 50)
    return () => clearTimeout(timer)
  }, [])

  const handleLogin = (userData: UserProfile) => {
    setUser(userData)
    if (typeof window !== 'undefined') {
      localStorage.setItem('wealthstack_user', JSON.stringify(userData))
    }
  }

  const handleLogout = () => {
    setUser(null)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('wealthstack_user')
    }
  }

  // Show loading state only briefly during initial load
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading WealthStack...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <AuthForm onSuccess={handleLogin} />
  }

  return <WealthStackDashboard user={user} onLogout={handleLogout} />
}

function WealthStackDashboard({ user, onLogout }: { user: UserProfile; onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for demonstration
  const portfolioData = {
    totalValue: 12500000,
    totalInvested: 8500000,
    xirr: 12.5,
    riskScore: 65,
    assetAllocation: {
      equity: 45,
      debt: 25,
      crypto: 8,
      gold: 7,
      realEstate: 10,
      cash: 5
    }
  }

  const goals = [
    {
      id: 1,
      name: 'Retirement Fund',
      targetAmount: 5000000,
      currentAmount: 1850000,
      targetDate: '2045-01-01',
      priority: 'HIGH',
      status: 'ACTIVE'
    },
    {
      id: 2,
      name: 'House Purchase',
      targetAmount: 2000000,
      currentAmount: 800000,
      targetDate: '2028-01-01',
      priority: 'MEDIUM',
      status: 'ACTIVE'
    },
    {
      id: 3,
      name: 'Child Education',
      targetAmount: 1500000,
      currentAmount: 450000,
      targetDate: '2035-01-01',
      priority: 'HIGH',
      status: 'ACTIVE'
    }
  ]

  const aiInsights = [
    {
      id: 1,
      type: 'RISK_ALERT',
      title: 'High Crypto Exposure',
      description: 'Your crypto allocation (8%) exceeds recommended limit for your risk profile. Consider reducing by 3%.',
      priority: 'HIGH'
    },
    {
      id: 2,
      type: 'OPPORTUNITY',
      title: 'Tax Saving Opportunity',
      description: 'You can save ₹46,800 in taxes by investing ₹1.5L in ELSS funds under Section 80C.',
      priority: 'MEDIUM'
    },
    {
      id: 3,
      type: 'GOAL_TRACKING',
      title: 'Retirement Goal Progress',
      description: 'Increase monthly SIP by ₹2,000 to achieve retirement goal with 90% probability.',
      priority: 'MEDIUM'
    }
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">WS</span>
                </div>
                <h1 className="text-2xl font-bold">WealthStack</h1>
              </div>
              <Badge variant="secondary">Unified Wealth Platform</Badge>
              <Badge variant={user.kycStatus === 'VERIFIED' ? 'default' : 'outline'}>
                {user.kycStatus}
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <Button variant="ghost" size="icon">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={onLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:grid-cols-12">
            <TabsTrigger value="overview" className="col-span-2">Overview</TabsTrigger>
            <TabsTrigger value="assets" className="col-span-2">Assets</TabsTrigger>
            <TabsTrigger value="goals" className="col-span-2">Goals</TabsTrigger>
            <TabsTrigger value="invest" className="col-span-2">Invest</TabsTrigger>
            <TabsTrigger value="ai" className="col-span-2">AI Insights</TabsTrigger>
            <TabsTrigger value="tax" className="col-span-2">Tax</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Welcome Message */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Welcome back, {user.name}!</h2>
                    <p className="text-muted-foreground">Here's your wealth overview for today</p>
                  </div>
                  <Badge variant="outline" className="text-sm">
                    Risk Profile: {user.riskProfile}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Portfolio Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Net Worth</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(portfolioData.totalValue)}</div>
                  <p className="text-xs text-muted-foreground">
                    <TrendingUp className="inline h-3 w-3" /> +{portfolioData.xirr}% XIRR
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
                  <Wallet className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(portfolioData.totalInvested)}</div>
                  <p className="text-xs text-muted-foreground">
                    +{formatCurrency(portfolioData.totalValue - portfolioData.totalInvested)} gains
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Risk Score</CardTitle>
                  <Shield className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{portfolioData.riskScore}/100</div>
                  <p className="text-xs text-muted-foreground">Moderate Risk</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Goals</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{goals.length}</div>
                  <p className="text-xs text-muted-foreground">On track</p>
                </CardContent>
              </Card>
            </div>

            {/* Asset Allocation & Goals */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Asset Allocation</CardTitle>
                  <CardDescription>Distribution across asset classes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(portfolioData.assetAllocation).map(([asset, percentage]) => (
                    <div key={asset} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="capitalize">{asset.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <span>{percentage}%</span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Goals Progress</CardTitle>
                  <CardDescription>Track your financial goals</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {goals.map((goal) => (
                    <div key={goal.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium">{goal.name}</span>
                          <Badge variant={goal.priority === 'HIGH' ? 'destructive' : 'secondary'}>
                            {goal.priority}
                          </Badge>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {getProgressPercentage(goal.currentAmount, goal.targetAmount).toFixed(0)}%
                        </span>
                      </div>
                      <Progress 
                        value={getProgressPercentage(goal.currentAmount, goal.targetAmount)} 
                        className="h-2" 
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{formatCurrency(goal.currentAmount)}</span>
                        <span>{formatCurrency(goal.targetAmount)}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5" />
                  <span>AI Wealth Insights</span>
                </CardTitle>
                <CardDescription>Personalized recommendations based on your portfolio</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {aiInsights.map((insight) => (
                    <div key={insight.id} className="flex items-start space-x-3 p-3 rounded-lg border">
                      <div className={`mt-1 h-2 w-2 rounded-full ${
                        insight.priority === 'HIGH' ? 'bg-red-500' : 
                        insight.priority === 'MEDIUM' ? 'bg-yellow-500' : 'bg-green-500'
                      }`} />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium">{insight.title}</h4>
                          <Badge variant={
                            insight.type === 'RISK_ALERT' ? 'destructive' :
                            insight.type === 'OPPORTUNITY' ? 'default' : 'secondary'
                          }>
                            {insight.type.replace('_', ' ')}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{insight.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Other tabs */}
          <TabsContent value="assets">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold mb-4">Asset Management</h2>
              <p className="text-muted-foreground">Comprehensive asset tracking across all classes</p>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle>Low Risk Assets</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Fixed Deposits, Bonds, NPS</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Medium Risk Assets</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Mutual Funds, REITs</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>High Risk Assets</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Stocks, Crypto, Alternatives</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="goals">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold mb-4">Goals Planning</h2>
              <p className="text-muted-foreground">Smart goal tracking and SIP planning</p>
            </div>
          </TabsContent>

          <TabsContent value="invest">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold mb-4">Investment Opportunities</h2>
              <p className="text-muted-foreground">AI-powered investment recommendations</p>
            </div>
          </TabsContent>

          <TabsContent value="ai">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold mb-4">AI Wealth Intelligence</h2>
              <p className="text-muted-foreground">Advanced AI insights and recommendations</p>
            </div>
          </TabsContent>

          <TabsContent value="tax">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold mb-4">Tax Planning</h2>
              <p className="text-muted-foreground">Tax optimization and compliance tools</p>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
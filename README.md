# 🏦 WealthStack

<div align="center">

![WealthStack Logo](https://via.placeholder.com/150x150/1e40af/ffffff?text=WS)

**The Unified Wealth Platform for All Asset Classes**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC)](https://tailwindcss.com/)

[Live Demo](#) • [Documentation](#) • [Report Bug](#) • [Request Feature](#)

</div>

## 📖 Table of Contents

- [About](#-about)
- [✨ Features](#-features)
- [🚀 Quick Start](#-quick-start)
- [🛠️ Installation](#️-installation)
- [📁 Project Structure](#-project-structure)
- [🔧 Configuration](#-configuration)
- [📊 Database Schema](#-database-schema)
- [🎯 Core Modules](#-core-modules)
- [🤖 AI Features](#-ai-features)
- [📱 Mobile Support](#-mobile-support)
- [🔐 Security](#-security)
- [🧪 Testing](#-testing)
- [📝 API Documentation](#-api-documentation)
- [🚀 Deployment](#-deployment)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## 🌟 About

**WealthStack** is a comprehensive wealth management platform that brings together all asset classes— from low-risk fixed deposits to high-risk crypto investments— under one unified interface. Powered by AI-driven intelligence, it helps users invest, track, optimize, and grow their wealth across multiple asset categories.

### 🎯 Vision

> **One App to Invest, Track, Optimize & Grow Wealth Across Low-Risk → High-Risk → Global → Alternative assets, powered by AI-driven intelligence.**

## ✨ Features

### 🔐 **User & Identity Management**
- ✅ Mobile / Email / Social login
- ✅ KYC (PAN, Aadhaar, CKYC) integration
- ✅ Risk profiling questionnaire
- ✅ Income & age-based suitability scoring
- ✅ Multi-user support (Retail, HNI, NRI, Family)

### 📊 **Unified Portfolio Dashboard**
- ✅ Real-time net worth tracking
- ✅ Asset-wise split (pie + bar charts)
- ✅ Risk exposure meter (Low / Medium / High)
- ✅ XIRR / CAGR tracking
- ✅ Multi-account aggregation

### 💰 **Multi-Asset Support**
- ✅ **Low Risk**: Fixed Deposits, RBI Bonds, Treasury Bills, Sovereign Gold Bonds, NPS
- ✅ **Medium Risk**: Corporate Bonds, Debt/Hybrid Mutual Funds, REITs/InvITs
- ✅ **High Risk**: Equity Mutual Funds, Direct Stocks, Small-cap & Mid-cap tracking
- ✅ **Crypto**: Bitcoin, Ethereum, Altcoins with risk controls
- ✅ **Global**: US Stocks (fractional), S&P 500, Nasdaq ETFs
- ✅ **Alternatives**: Angel investments, P2P lending, Digital Gold

### 🧠 **AI Wealth Intelligence**
- ✅ Personalized asset allocation
- ✅ Dynamic rebalancing suggestions
- ✅ Market regime detection
- ✅ Downside protection alerts
- ✅ Tax optimization recommendations

### 🎯 **Goals & SIP Engine**
- ✅ Goal-based investing (Retirement, House, Education)
- ✅ Smart SIP features with auto asset allocation
- ✅ Step-up SIP (yearly increase)
- ✅ Goal success probability calculation
- ✅ Shortfall alerts

### 🧾 **Tax & Compliance**
- ✅ Capital gains calculation (LTCG / STCG)
- ✅ Tax harvesting suggestions
- ✅ Section 80C / 80CCD tracking
- ✅ Annual tax-ready statements
- ✅ CA-friendly PDF reports

### 📱 **Mobile-First Design**
- ✅ Responsive design for all devices
- ✅ Touch-optimized interface
- ✅ Progressive Web App (PWA) ready
- ✅ Biometric authentication support

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn or bun
- Git

### One-Click Setup

```bash
# Clone the repository
git clone https://github.com/jitenkr2030/WealthStack.git
cd WealthStack

# Install dependencies
bun install

# Setup environment
cp .env.example .env

# Initialize database
bun run db:push

# Start development server
bun run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application in action!

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/jitenkr2030/WealthStack.git
cd WealthStack
```

### 2. Install Dependencies

```bash
# Using bun (recommended)
bun install

# Or using npm
npm install

# Or using yarn
yarn install
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# API Keys (optional for production)
OPENAI_API_KEY="your-openai-key"
PLAID_CLIENT_ID="your-plaid-id"
PLAID_SECRET="your-plaid-secret"
```

### 4. Database Setup

```bash
# Generate Prisma client
bun run db:generate

# Push schema to database
bun run db:push

# (Optional) Run migrations
bun run db:migrate
```

### 5. Start Development

```bash
# Development server
bun run dev

# Production build
bun run build

# Start production server
bun run start
```

## 📁 Project Structure

```
WealthStack/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   ├── portfolio/     # Portfolio management
│   │   │   ├── assets/        # Asset management
│   │   │   ├── goals/         # Goals & SIPs
│   │   │   ├── ai/            # AI insights
│   │   │   └── tax/           # Tax & compliance
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── auth/              # Authentication components
│   │   ├── dashboard/         # Dashboard components
│   │   ├── assets/            # Asset management components
│   │   ├── goals/             # Goal tracking components
│   │   ├── tax/               # Tax components
│   │   ├── ui/                # shadcn/ui components
│   │   └── WealthStackApp.tsx # Main app component
│   ├── lib/                   # Utility libraries
│   │   ├── auth/              # Authentication utilities
│   │   ├── ai/                # AI/ML utilities
│   │   ├── db.ts              # Database client
│   │   ├── types/             # TypeScript types
│   │   └── utils/             # Helper functions
│   └── hooks/                 # Custom React hooks
├── prisma/
│   └── schema.prisma          # Database schema
├── public/                    # Static assets
├── docs/                      # Documentation
├── .env.example               # Environment template
├── package.json               # Dependencies
├── tailwind.config.ts         # Tailwind config
├── next.config.ts             # Next.js config
└── README.md                  # This file
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | Database connection string | `file:./dev.db` |
| `NEXTAUTH_URL` | NextAuth URL | `http://localhost:3000` |
| `NEXTAUTH_SECRET` | NextAuth secret | Required |
| `OPENAI_API_KEY` | OpenAI API key for AI features | Optional |
| `PLAID_CLIENT_ID` | Plaid client ID for bank linking | Optional |
| `PLAID_SECRET` | Plaid secret for bank linking | Optional |

### Database Configuration

The application uses **Prisma ORM** with **SQLite** for development. For production, you can easily switch to PostgreSQL or MySQL by updating the `DATABASE_URL`.

## 📊 Database Schema

WealthStack uses a comprehensive database schema with **15+ models**:

### Core Models
- **User**: User profiles, KYC status, risk profiling
- **Portfolio**: User portfolios with metrics
- **Asset**: Individual assets across all classes
- **Transaction**: Buy/sell/investment transactions
- **Goal**: Financial goals with tracking
- **SIP**: Systematic Investment Plans

### Supporting Models
- **Account**: Linked bank/brokerage accounts
- **AIInsight**: AI-powered recommendations
- **TaxReport**: Tax calculations and reports
- **Notification**: User notifications
- **UserDocument**: KYC documents

### Key Features
- ✅ **Type-safe** with TypeScript
- ✅ **Relationships** between all entities
- ✅ **Enums** for asset types, risk profiles, etc.
- ✅ **Indexes** for performance optimization
- ✅ **Constraints** for data integrity

## 🎯 Core Modules

### 1. Authentication & Onboarding
```typescript
// User registration with risk profiling
const user = await registerUser({
  email: 'user@example.com',
  name: 'John Doe',
  riskProfile: 'MODERATE',
  annualIncome: 1500000
});
```

### 2. Portfolio Management
```typescript
// Get comprehensive portfolio overview
const portfolio = await getPortfolio(userId, {
  includeAssets: true,
  includeTransactions: true,
  calculateMetrics: true
});
```

### 3. AI Insights
```typescript
// Get AI-powered recommendations
const insights = await getAIInsights(userId, {
  includeRiskAnalysis: true,
  includeTaxOptimization: true,
  includeGoalTracking: true
});
```

### 4. Goal Tracking
```typescript
// Create and track financial goals
const goal = await createGoal({
  userId: 'user-id',
  name: 'Retirement Fund',
  targetAmount: 5000000,
  targetDate: '2045-01-01'
});
```

## 🤖 AI Features

WealthStack's AI engine provides:

### 🔍 **Portfolio Analysis**
- **Risk Assessment**: Real-time risk scoring based on asset allocation
- **Diversification Analysis**: Identify concentration risks
- **Performance Attribution**: Understand what drives returns

### 💡 **Smart Recommendations**
- **Rebalancing**: Suggest optimal asset allocation changes
- **Tax Optimization**: Identify tax-saving opportunities
- **Goal Planning**: Recommend SIP amounts to achieve goals

### 📈 **Market Intelligence**
- **Opportunity Detection**: Identify investment opportunities
- **Risk Alerts**: Early warning for market volatility
- **Regulatory Updates**: Track changes in tax/investment laws

### 🔧 **Technical Implementation**
- **Rule-based Engine**: For consistent recommendations
- **Machine Learning**: For pattern recognition (future enhancement)
- **Real-time Processing**: For up-to-date insights

## 📱 Mobile Support

### Responsive Design
- **Mobile-First**: Designed for mobile devices first
- **Touch Optimized**: Large touch targets and gestures
- **Adaptive Layout**: Works on all screen sizes

### Progressive Web App (PWA)
- **Offline Support**: Core features work offline
- **App-like Experience**: Installable on home screen
- **Push Notifications**: For important alerts

### Performance
- **Lazy Loading**: Components loaded as needed
- **Optimized Images**: Responsive image loading
- **Fast Navigation**: Smooth transitions and animations

## 🔐 Security

### Data Protection
- **Encryption**: All sensitive data encrypted at rest
- **Secure Authentication**: JWT-based auth with refresh tokens
- **API Security**: Rate limiting and input validation

### Compliance
- **SEBI Compliant**: Follows Indian investment regulations
- **Privacy First**: GDPR-like data protection
- **Audit Logs**: Complete activity tracking

### Best Practices
- **Zero-Custody**: We don't hold user funds
- **Read-only Access**: Portfolio aggregation without transaction rights
- **2FA Support**: Two-factor authentication available

## 🧪 Testing

### Running Tests
```bash
# Run unit tests
bun run test

# Run integration tests
bun run test:integration

# Run E2E tests
bun run test:e2e

# Test coverage
bun run test:coverage
```

### Test Structure
```
tests/
├── unit/                    # Unit tests
├── integration/             # Integration tests
├── e2e/                     # End-to-end tests
└── __mocks__/               # Mock files
```

## 📝 API Documentation

### Authentication Endpoints
```http
POST /api/auth/register     # User registration
POST /api/auth/login        # User login
POST /api/auth/logout       # User logout
GET  /api/auth/profile      # Get user profile
```

### Portfolio Endpoints
```http
GET    /api/portfolio       # Get user portfolio
POST   /api/portfolio       # Create new portfolio
PUT    /api/portfolio/:id   # Update portfolio
DELETE /api/portfolio/:id   # Delete portfolio
```

### Assets Endpoints
```http
GET    /api/assets          # Get user assets
POST   /api/assets          # Add new asset
PUT    /api/assets/:id      # Update asset
DELETE /api/assets/:id      # Delete asset
```

### AI Endpoints
```http
GET /api/ai/insights        # Get AI recommendations
GET /api/ai/risk-analysis   # Get risk analysis
GET /api/ai/opportunities   # Get market opportunities
```

### Response Format
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel --prod
```

### Docker
```bash
# Build Docker image
docker build -t wealthstack .

# Run container
docker run -p 3000:3000 wealthstack
```

### Traditional Hosting
```bash
# Build for production
bun run build

# Start production server
bun run start
```

### Environment Setup for Production
```env
NODE_ENV=production
DATABASE_URL="postgresql://user:pass@host:port/db"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="production-secret-key"
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- Use **TypeScript** for all new code
- Follow **ESLint** configuration
- Write **tests** for new features
- Update **documentation** as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Prisma](https://www.prisma.io/) - Database toolkit
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Radix UI](https://www.radix-ui.com/) - Primitive components

## 📞 Support

- 📧 Email: support@wealthstack.com
- 🐦 Twitter: [@WealthStack](https://twitter.com/wealthstack)
- 💬 Discord: [Join our community](https://discord.gg/wealthstack)
- 📖 Documentation: [docs.wealthstack.com](https://docs.wealthstack.com)

---

<div align="center">

**[⭐ Star this repo](https://github.com/jitenkr2030/WealthStack) if it helped you!**

Made with ❤️ by the WealthStack Team

</div>
# نظام المحاسبة والعمليات - سُمَّار و ڤوغ

Arabic-first F&B Accounting & Operations Management System for Sumar and Vogue brands.

## 🚀 Features

- ✅ Multi-brand management (سُمَّار / ڤوغ)
- ✅ Multi-branch support
- ✅ Arabic RTL interface with English toggle
- ✅ Role-based access control (Owner, Manager, Cashier, Accountant)
- ✅ Daily sales entry with payment methods
- ✅ Expense tracking with receipts
- ✅ Purchase & inventory management
- ✅ Real-time profit calculations (Gross & Net)
- ✅ Comprehensive reports & exports
- ✅ Audit logging
- ✅ Mobile-responsive design
- ✅ Hijri & Gregorian date support

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **UI**: TailwindCSS + shadcn/ui + RTL support
- **Backend**: Next.js API Routes + Server Actions
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth.js
- **Validation**: Zod
- **Deployment**: Docker + Docker Compose

## 📋 Prerequisites

- Node.js 18+ 
- Docker & Docker Compose
- pnpm (recommended) or npm

## 🚦 Quick Start

### 1. Clone and Install

```bash
cd fnb-accounting-system
pnpm install
```

### 2. Environment Setup

Create `.env` file:

```env
# Database
DATABASE_URL="postgresql://fnb_user:fnb_password@localhost:5432/fnb_db?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-change-this-in-production"

# Optional: File Upload (S3-ready)
# AWS_ACCESS_KEY_ID=""
# AWS_SECRET_ACCESS_KEY=""
# AWS_REGION="us-east-1"
# AWS_S3_BUCKET=""
```

### 3. Start Database

```bash
docker-compose up -d postgres
```

### 4. Run Migrations & Seed

```bash
pnpm prisma migrate dev
pnpm prisma db seed
```

### 5. Start Development Server

```bash
pnpm dev
```

Visit: http://localhost:3000

### 6. Default Login

```
Email: admin@sumar.sa
Password: Admin@123
```

## 🐳 Full Docker Setup

Start everything with Docker:

```bash
docker-compose up --build
```

## 📁 Project Structure

```
fnb-accounting-system/
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── seed.ts                # Seed data
│   └── migrations/            # Database migrations
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── (auth)/           # Auth pages
│   │   ├── (dashboard)/      # Main app pages
│   │   ├── api/              # API routes
│   │   └── layout.tsx        # Root layout
│   ├── components/           # React components
│   │   ├── ui/              # shadcn/ui components
│   │   └── ...              # Custom components
│   ├── lib/                 # Utilities
│   │   ├── auth.ts         # NextAuth config
│   │   ├── db.ts           # Prisma client
│   │   ├── validations.ts  # Zod schemas
│   │   └── utils.ts        # Helpers
│   ├── actions/            # Server actions
│   └── types/              # TypeScript types
├── public/                 # Static assets
├── docker-compose.yml     # Docker services
├── Dockerfile            # App container
└── package.json         # Dependencies
```

## 🎯 Core Modules

### 1. Dashboard
- KPIs: Today's sales, expenses, profit
- Charts: Revenue trends, expense breakdown
- Multi-brand comparison

### 2. Daily Sales
- Quick entry form with payment methods
- Category-wise sales (optional)
- Daily closing with cash variance

### 3. Expenses
- Category-based tracking
- Receipt upload
- Approval workflow

### 4. Purchases & Inventory
- Supplier management
- Purchase invoices
- Inventory tracking with average cost
- Low stock alerts

### 5. Reports
- Profit & Loss (P&L)
- Expense analysis
- Sales reports
- Export to CSV/Excel

### 6. Admin
- User management with roles
- Brand & branch setup
- Category configuration
- System settings

## 🔐 Roles & Permissions

| Feature | Owner | Manager | Cashier | Accountant |
|---------|-------|---------|---------|------------|
| Dashboard | ✅ | ✅ | ✅ | ✅ |
| Daily Sales | ✅ | ✅ | ✅ | ❌ |
| Expenses | ✅ | ✅ | ❌ | View Only |
| Purchases | ✅ | ✅ | ❌ | View Only |
| Reports | ✅ | ✅ | ❌ | ✅ |
| Export | ✅ | ✅ | ❌ | ✅ |
| Admin | ✅ | ❌ | ❌ | ❌ |
| Delete | ✅ | ✅ | ❌ | ❌ |

## 📊 Database Schema

Key entities:
- **Brand**: سُمَّار, ڤوغ
- **Branch**: Multiple locations per brand
- **User**: Authentication & authorization
- **Product**: Menu items with pricing
- **Sale**: Daily sales records
- **Expense**: Operating expenses
- **Purchase**: Supplier invoices
- **InventoryItem**: Ingredients & materials
- **DailyClosing**: Cash reconciliation
- **AuditLog**: Change tracking

## 🧪 Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Coverage
pnpm test:coverage
```

## 🚀 Production Deployment

### Using Docker

```bash
# Build production image
docker build -t fnb-accounting:latest .

# Run with docker-compose
docker-compose -f docker-compose.prod.yml up -d
```

### Environment Variables (Production)

```env
NODE_ENV=production
DATABASE_URL="postgresql://user:pass@prod-db:5432/fnb_prod"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="strong-random-secret-minimum-32-chars"
```

## 📱 Mobile Support

The app is fully responsive and optimized for:
- Daily closing on mobile devices
- Touch-friendly numeric inputs
- Offline-first capabilities (PWA ready)

## 🌐 Localization

- Primary: Arabic (RTL)
- Secondary: English (LTR)
- Currency: SAR (ر.س)
- Date formats: Hijri & Gregorian
- Number formats: Arabic numerals support

## 🔄 Backup & Recovery

```bash
# Backup database
docker exec fnb-postgres pg_dump -U fnb_user fnb_db > backup.sql

# Restore database
docker exec -i fnb-postgres psql -U fnb_user fnb_db < backup.sql
```

## 📝 API Documentation

API routes are available at `/api/*`:

- `/api/auth/*` - Authentication
- `/api/sales` - Sales operations
- `/api/expenses` - Expense management
- `/api/purchases` - Purchase tracking
- `/api/inventory` - Inventory management
- `/api/reports` - Report generation
- `/api/admin/*` - Admin functions

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

Proprietary - All rights reserved

## 🆘 Support

For support, email: support@sumar.sa

## 🎉 Acknowledgments

Built with ❤️ for سُمَّار and ڤوغ brands

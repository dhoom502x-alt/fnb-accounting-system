#!/bin/bash

# F&B Accounting System - Complete Setup Script
# This script creates all necessary files for the application

set -e

echo "🚀 Setting up F&B Accounting System..."

BASE_DIR="/home/claude/fnb-accounting-system"
cd "$BASE_DIR"

# Create directory structure
echo "📁 Creating directory structure..."
mkdir -p src/{app,components,lib,types,actions}
mkdir -p src/app/{api,\(auth\),\(dashboard\)}
mkdir -p src/app/api/{auth,sales,expenses,purchases,inventory,reports,admin}
mkdir -p src/app/\(dashboard\)/{dashboard,sales,expenses,purchases,inventory,reports,admin}
mkdir -p src/components/{ui,layout,forms,charts}
mkdir -p public/uploads
mkdir -p prisma/migrations

echo "✅ Directory structure created"

# Create .env.example
cat > .env.example << 'ENVEOF'
# Database
DATABASE_URL="postgresql://fnb_user:fnb_password@localhost:5432/fnb_db?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-change-this-in-production-minimum-32-chars"

# Optional: File Upload (S3)
# AWS_ACCESS_KEY_ID=""
# AWS_SECRET_ACCESS_KEY=""
# AWS_REGION="us-east-1"
# AWS_S3_BUCKET=""
ENVEOF

# Create .gitignore
cat > .gitignore << 'GITEOF'
# Dependencies
/node_modules
/.pnp
.pnp.js

# Testing
/coverage

# Next.js
/.next/
/out/

# Production
/build

# Misc
.DS_Store
*.pem

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Local env files
.env
.env*.local

# Vercel
.vercel

# TypeScript
*.tsbuildinfo
next-env.d.ts

# Prisma
/prisma/migrations/*
!/prisma/migrations/.gitkeep

# Uploads
/public/uploads/*
!/public/uploads/.gitkeep
GITEOF

# Create migrations directory placeholder
touch prisma/migrations/.gitkeep
touch public/uploads/.gitkeep

echo "✅ Configuration files created"
echo "🎉 Setup complete! Next steps:"
echo ""
echo "1. Copy .env.example to .env and configure"
echo "2. Run: pnpm install"
echo "3. Run: docker-compose up -d postgres"
echo "4. Run: pnpm prisma migrate dev"
echo "5. Run: pnpm prisma db seed"
echo "6. Run: pnpm dev"
echo ""
echo "Default login: admin@sumar.sa / Admin@123"

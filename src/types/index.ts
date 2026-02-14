import { UserRole } from '@prisma/client';
import { DefaultSession } from 'next-auth';

// Extend NextAuth types
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: UserRole;
      brandAccess: { id: string; name: string }[];
      branchAccess: { id: string }[];
    } & DefaultSession['user'];
  }

  interface User {
    role: UserRole;
    brandAccess: { id: string; name: string }[];
    branchAccess: { id: string }[];
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    role: UserRole;
    brandAccess: { id: string; name: string }[];
    branchAccess: { id: string }[];
  }
}

// App types
export interface DashboardStats {
  todaySales: number;
  todayExpenses: number;
  todayProfit: number;
  monthSales: number;
  monthExpenses: number;
  monthProfit: number;
  lowStockItems: number;
}

export interface SalesChartData {
  date: string;
  sales: number;
  expenses: number;
  profit: number;
}

export interface ExpenseCategoryData {
  category: string;
  amount: number;
  percentage: number;
}

export interface ProfitLossReport {
  period: string;
  revenue: number;
  cogs: number;
  grossProfit: number;
  expenses: {
    category: string;
    amount: number;
  }[];
  totalExpenses: number;
  netProfit: number;
  profitMargin: number;
}

export interface BrandComparison {
  brandName: string;
  sales: number;
  expenses: number;
  profit: number;
  profitMargin: number;
}

export interface InventoryAlert {
  itemName: string;
  currentQuantity: number;
  minQuantity: number;
  unit: string;
}

export type Language = 'ar' | 'en';

export type DateFormat = 'gregorian' | 'hijri';

export type PaymentMethod = 'cash' | 'card' | 'delivery' | 'bank';

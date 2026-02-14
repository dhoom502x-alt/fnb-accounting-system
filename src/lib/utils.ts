import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format currency to SAR
export function formatCurrency(amount: number | string): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: 'SAR',
    minimumFractionDigits: 2,
  }).format(num);
}

// Format number
export function formatNumber(num: number | string): string {
  const value = typeof num === 'string' ? parseFloat(num) : num;
  return new Intl.NumberFormat('ar-SA').format(value);
}

// Format date
export function formatDate(date: Date | string, locale: string = 'ar-SA'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
}

// Format date short
export function formatDateShort(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

// Get date range for filters
export function getDateRange(period: 'today' | 'week' | 'month' | 'year'): { from: Date; to: Date } {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  switch (period) {
    case 'today':
      return { from: today, to: now };
    
    case 'week':
      const weekAgo = new Date(today);
      weekAgo.setDate(weekAgo.getDate() - 7);
      return { from: weekAgo, to: now };
    
    case 'month':
      const monthAgo = new Date(today);
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      return { from: monthAgo, to: now };
    
    case 'year':
      const yearAgo = new Date(today);
      yearAgo.setFullYear(yearAgo.getFullYear() - 1);
      return { from: yearAgo, to: now };
    
    default:
      return { from: today, to: now };
  }
}

// Calculate percentage
export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0;
  return (value / total) * 100;
}

// Calculate variance
export function calculateVariance(expected: number, actual: number): number {
  return actual - expected;
}

// Calculate profit margin
export function calculateProfitMargin(revenue: number, cost: number): number {
  if (revenue === 0) return 0;
  return ((revenue - cost) / revenue) * 100;
}

// Get fiscal month dates
export function getFiscalMonthDates(year: number, month: number): { start: Date; end: Date } {
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 0, 23, 59, 59);
  return { start, end };
}

// Convert Gregorian to Hijri (simplified - would need proper library in production)
export function toHijri(date: Date): string {
  // This is a placeholder - in production, use a proper Hijri calendar library
  // like date-fns-jalali or moment-hijri
  return formatDate(date, 'ar-SA');
}

// Parse decimal from string
export function parseDecimal(value: string | number): number {
  if (typeof value === 'number') return value;
  return parseFloat(value.replace(/[^0-9.-]/g, '')) || 0;
}

// Truncate text
export function truncate(str: string, length: number = 50): string {
  if (str.length <= length) return str;
  return str.substring(0, length) + '...';
}

// Download CSV
export function downloadCSV(data: any[], filename: string) {
  if (!data.length) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row =>
      headers.map(header => {
        const value = row[header];
        return typeof value === 'string' && value.includes(',')
          ? `"${value}"`
          : value;
      }).join(',')
    ),
  ].join('\n');

  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
}

// Role permissions
export function hasPermission(userRole: string, action: 'create' | 'edit' | 'delete' | 'view' | 'export'): boolean {
  const permissions = {
    OWNER: ['create', 'edit', 'delete', 'view', 'export'],
    MANAGER: ['create', 'edit', 'delete', 'view', 'export'],
    ACCOUNTANT: ['view', 'export'],
    CASHIER: ['create', 'view'],
  };

  return permissions[userRole as keyof typeof permissions]?.includes(action) || false;
}

// Check if user has access to brand
export function hasBrandAccess(userBrandAccess: any[], brandId: string): boolean {
  return userBrandAccess.some(ba => ba.id === brandId);
}

// Check if user has access to branch
export function hasBranchAccess(userBranchAccess: any[], branchId: string): boolean {
  return userBranchAccess.some(ba => ba.id === branchId);
}

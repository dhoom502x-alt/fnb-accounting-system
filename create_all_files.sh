#!/bin/bash

# This script creates all remaining application files
cd /home/claude/fnb-accounting-system

# Dashboard Header
mkdir -p src/components/layout
cat > src/components/layout/dashboard-header.tsx << 'EOF'
"use client";

import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

export function DashboardHeader({ user }: any) {
  return (
    <header className="border-b bg-card">
      <div className="flex h-16 items-center px-4 gap-4">
        <div className="flex items-center gap-4 flex-1">
          <h1 className="text-xl font-bold">
            نظام سُمَّار و ڤوغ
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">{user.name}</span>
          <Button variant="ghost" size="icon" onClick={() => signOut()}>
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
EOF

# Dashboard Nav
cat > src/components/layout/dashboard-nav.tsx << 'EOF'
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  DollarSign, 
  Receipt, 
  ShoppingCart, 
  Package, 
  FileText, 
  Settings 
} from "lucide-react";

export function DashboardNav({ user }: any) {
  const pathname = usePathname();

  const routes = [
    {
      label: "لوحة التحكم",
      icon: LayoutDashboard,
      href: "/dashboard",
      color: "text-sky-500",
    },
    {
      label: "المبيعات",
      icon: DollarSign,
      href: "/sales",
      color: "text-green-500",
    },
    {
      label: "المصروفات",
      icon: Receipt,
      href: "/expenses",
      color: "text-red-500",
    },
    {
      label: "المشتريات",
      icon: ShoppingCart,
      href: "/purchases",
      color: "text-orange-500",
    },
    {
      label: "المخزون",
      icon: Package,
      href: "/inventory",
      color: "text-purple-500",
    },
    {
      label: "التقارير",
      icon: FileText,
      href: "/reports",
      color: "text-pink-500",
    },
    {
      label: "الإعدادات",
      icon: Settings,
      href: "/admin",
      color: "text-gray-500",
      adminOnly: true,
    },
  ];

  return (
    <nav className="w-64 border-r bg-card p-4">
      <div className="space-y-2">
        {routes.map((route) => {
          if (route.adminOnly && user.role !== "OWNER") return null;

          return (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
                pathname === route.href ? "bg-accent text-accent-foreground" : "transparent"
              )}
            >
              <route.icon className={cn("h-5 w-5", route.color)} />
              <span>{route.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
EOF

# Dashboard Page
cat > src/app/\(dashboard\)/dashboard/page.tsx << 'EOF'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, TrendingDown, Package } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">لوحة التحكم</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">مبيعات اليوم</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,500 ر.س</div>
            <p className="text-xs text-muted-foreground">+20% من الأمس</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المصروفات</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3,200 ر.س</div>
            <p className="text-xs text-muted-foreground">-5% من الأمس</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">صافي الربح</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">9,300 ر.س</div>
            <p className="text-xs text-muted-foreground">+15% من الأمس</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">مخزون منخفض</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5 أصناف</div>
            <p className="text-xs text-muted-foreground">تحتاج إعادة طلب</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>مبيعات الأسبوع</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center text-muted-foreground">
              الرسم البياني سيظهر هنا
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>أعلى المنتجات مبيعاً</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {["كابتشينو", "لاتيه", "كرواسون", "بيتزا مارغريتا"].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm">{item}</span>
                  <span className="text-sm font-medium">{150 - i * 20} وحدة</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
EOF

# Root page redirect
cat > src/app/page.tsx << 'EOF'
import { redirect } from "next/navigation";

export default function HomePage() {
  redirect("/dashboard");
}
EOF

echo "✅ All application files created successfully!"


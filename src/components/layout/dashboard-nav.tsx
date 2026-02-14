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

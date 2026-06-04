"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  FileText,
  History,
  Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";

const navItems = [
  {
    href: "/",
    label: "Дашборд",
    icon: LayoutDashboard,
  },
  {
    href: "/shipments",
    label: "Поставки",
    icon: Package,
  },
  {
    href: "/documents",
    label: "Документы",
    icon: FileText,
  },
  {
    href: "/history",
    label: "История",
    icon: History,
  },
  {
    href: "/notifications",
    label: "Уведомления",
    icon: Bell,
    badge: true,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { unreadCount } = useAppStore();

  return (
    <aside className="fixed left-0 top-0 z-40 h-full w-64 border-r border-border bg-card text-foreground shadow-sm">
      {/* Header */}
      <div className="flex h-20 flex-col items-start justify-center border-b border-border px-6">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-lg font-bold tracking-tight text-foreground">
            Контроль поставок
          </h1>
          <p className="text-xs text-muted-foreground font-normal">
            Система управления поставками
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-150 relative",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-foreground hover:bg-secondary hover:text-secondary-foreground"
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.badge && unreadCount > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-error px-1.5 text-[10px] font-bold text-white ml-auto">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="text-xs text-muted-foreground">
          <p className="font-medium text-foreground mb-1">Контроль поставок</p>
          <p>Логистическая система управления</p>
        </div>
      </div>
    </aside>
  );
}


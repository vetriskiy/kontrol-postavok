"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/app-layout";
import { useAppStore } from "@/store/app-store";
import { formatDateTime } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bell,
  CheckCheck,
  AlertTriangle,
  FileText,
  Activity,
  DollarSign,
  Settings,
  ArrowRight,
  Package,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { NotificationType } from "@/types";

const typeConfig: Record<
  NotificationType,
  { icon: React.ElementType; color: string; bg: string; label: string }
> = {
  status_change: {
    icon: Activity,
    color: "text-blue-700",
    bg: "bg-blue-50",
    label: "Смена статуса",
  },
  document_uploaded: {
    icon: FileText,
    color: "text-success",
    bg: "bg-success/10",
    label: "Документ",
  },
  document_approved: {
    icon: FileText,
    color: "text-success",
    bg: "bg-success/10",
    label: "Документ",
  },
  document_rejected: {
    icon: FileText,
    color: "text-error",
    bg: "bg-error/10",
    label: "Документ",
  },
  deadline_approaching: {
    icon: AlertTriangle,
    color: "text-warning",
    bg: "bg-warning/10",
    label: "Срок",
  },
  customs_delay: {
    icon: AlertTriangle,
    color: "text-orange-700",
    bg: "bg-orange-50",
    label: "Таможня",
  },
  payment_due: {
    icon: DollarSign,
    color: "text-purple-700",
    bg: "bg-purple-50",
    label: "Платеж",
  },
  system: {
    icon: Settings,
    color: "text-muted-foreground",
    bg: "bg-secondary",
    label: "Система",
  },
};

export default function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead, unreadCount } =
    useAppStore();
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = notifications
    .filter((n) => {
      if (filter === "unread") return !n.read;
      if (filter === "read") return n.read;
      return true;
    })
    .filter((n) => typeFilter === "all" || n.type === typeFilter)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3">
              <Bell className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-3xl font-bold text-foreground">Уведомления</h1>
                {unreadCount > 0 && (
                  <Badge className="text-xs bg-error text-white mt-0.5">
                    {unreadCount} непрочитано
                  </Badge>
                )}
              </div>
            </div>
            {unreadCount === 0 && (
              <p className="text-sm text-muted-foreground mt-1">
                Будьте в курсе активности поставок и документов
              </p>
            )}
          </div>
          {unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={markAllNotificationsRead}
              className="gap-2"
            >
              <CheckCheck className="h-4 w-4" />
              Отметить все как прочитанные
            </Button>
          )}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex rounded-lg border border-border bg-secondary p-0.5">
            {[
              { value: "all", label: "Все" },
              { value: "unread", label: "Непрочитанные" },
              { value: "read", label: "Прочитанные" },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFilter(opt.value as "all" | "unread" | "read")}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-all",
                  filter === opt.value
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Тип" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все типы</SelectItem>
              <SelectItem value="status_change">Смена статуса</SelectItem>
              <SelectItem value="document_uploaded">Загрузка документов</SelectItem>
              <SelectItem value="document_approved">Одобрение документов</SelectItem>
              <SelectItem value="document_rejected">Отклонение документов</SelectItem>
              <SelectItem value="deadline_approaching">Сроки</SelectItem>
              <SelectItem value="customs_delay">Таможенные задержки</SelectItem>
              <SelectItem value="payment_due">Платежи</SelectItem>
              <SelectItem value="system">Система</SelectItem>
            </SelectContent>
          </Select>

          <span className="text-sm text-muted-foreground">
            {filtered.length} уведомлений
          </span>
        </div>

        {/* Notifications List */}
        <div className="space-y-2">
          {filtered.length === 0 ? (
            <Card className="border-border">
              <CardContent className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <Bell className="h-10 w-10 mb-3 opacity-30" />
                <p>Уведомления не найдены</p>
              </CardContent>
            </Card>
          ) : (
            filtered.map((notif) => {
              const cfg = typeConfig[notif.type];
              const Icon = cfg.icon;

              return (
                <Card
                  key={notif.id}
                  className={cn(
                    "cursor-pointer transition-all hover:shadow-sm border-border",
                    !notif.read && "border-primary/30 bg-primary/5"
                  )}
                  onClick={() => markNotificationRead(notif.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {/* Icon */}
                      <div className={cn("h-9 w-9 rounded-full flex items-center justify-center shrink-0", cfg.bg)}>
                        <Icon className={cn("h-4 w-4", cfg.color)} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-foreground">{notif.title}</span>
                            <Badge variant="outline" className={cn("text-[10px] px-1.5 py-0", cfg.color)}>
                              {cfg.label}
                            </Badge>
                            {!notif.read && (
                              <span className="h-2 w-2 rounded-full bg-primary" />
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground shrink-0">
                            {formatDateTime(notif.createdAt)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">
                          {notif.message}
                        </p>
                        {notif.shipmentRef && (
                          <div className="mt-2 flex items-center gap-1">
                            <Package className="h-3.5 w-3.5 text-muted-foreground" />
                            <Link
                              href={`/shipments/${notif.shipmentId}`}
                              className="text-xs text-primary hover:underline font-mono"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {notif.shipmentRef}
                            </Link>
                            <ArrowRight className="h-3 w-3 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </AppLayout>
  );
}

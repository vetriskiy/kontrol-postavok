"use client";

import React from "react";
import {
  Package,
  CheckCircle,
  FileWarning,
  DollarSign,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { getKPIData } from "@/lib/mock-data";

const kpiData = getKPIData();

const kpis = [
  {
    title: "Всего поставок",
    value: kpiData.totalShipments.toString(),
    subtitle: `${kpiData.activeShipments} активных`,
    icon: Package,
    trend: "+3 в этом месяце",
    trendUp: true,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Завершено",
    value: kpiData.completedThisMonth.toString(),
    subtitle: "Успешно доставлено",
    icon: CheckCircle,
    trend: "+2 vs прошлый месяц",
    trendUp: true,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    title: "Документы ожидают",
    value: kpiData.pendingDocuments.toString(),
    subtitle: "Ожидают проверку",
    icon: FileWarning,
    trend: "-5 vs неделю назад",
    trendUp: false,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    title: "Общая стоимость",
    value: formatCurrency(kpiData.totalValueUsd),
    subtitle: "Стоимость активного груза",
    icon: DollarSign,
    trend: "+12% vs прошлый квартал",
    trendUp: true,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "Доставки вовремя",
    value: `${kpiData.onTimeDeliveryRate}%`,
    subtitle: "За последние 30 дней",
    icon: TrendingUp,
    trend: "+2% vs прошлый месяц",
    trendUp: true,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Ср. время в пути",
    value: `${kpiData.avgTransitDays}д`,
    subtitle: "Среднее по морскому грузу",
    icon: Clock,
    trend: "-2d улучшение",
    trendUp: true,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

export function KPICards() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
      {kpis.map((kpi) => (
        <Card key={kpi.title} className="hover:shadow-md transition-shadow border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className={`rounded-lg p-2 ${kpi.bgColor}`}>
                <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
              </div>
              <div
                className={`flex items-center gap-0.5 text-xs font-medium ${
                  kpi.trendUp ? "text-success" : "text-error"
                }`}
              >
                {kpi.trendUp ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold tracking-tight text-foreground">{kpi.value}</div>
              <div className="text-xs font-medium text-foreground">{kpi.title}</div>
              <div className="text-xs text-muted-foreground">{kpi.subtitle}</div>
            </div>
            <div className={`mt-2 text-xs font-medium ${kpi.trendUp ? "text-success" : "text-error"}`}>
              {kpi.trend}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}


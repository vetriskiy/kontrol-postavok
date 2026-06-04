import { AppLayout } from "@/components/layout/app-layout";
import { KPICards } from "@/components/dashboard/kpi-cards";
import { ShipmentsTable } from "@/components/shipments/shipments-table";
import { shipments, notifications } from "@/lib/mock-data";
import { shipmentStatusConfig } from "@/lib/status-config";
import Link from "next/link";
import { ArrowRight, AlertTriangle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

const urgentShipments = shipments.filter(
  (s) => s.priority === "urgent" || s.priority === "high"
).slice(0, 5);

const upcomingETAs = [...shipments]
  .filter((s) => s.status !== "completed")
  .sort((a, b) => new Date(a.eta).getTime() - new Date(b.eta).getTime())
  .slice(0, 5);

const pendingDocs = notifications.filter((n) => n.type === "document_uploaded" && !n.read).length;

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Дашборд</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Обзор логистических операций и активных поставок
            </p>
          </div>
          <Link
            href="/shipments"
            className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 font-medium"
          >
            Все поставки <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* KPI Cards */}
        <div className="pt-2">
          <KPICards />
        </div>

        {/* Main Shipments Table Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Активные поставки</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Список всех текущих и предстоящих поставок
              </p>
            </div>
          </div>
          <ShipmentsTable />
        </div>

        {/* Sidebar Information */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Pending Documents */}
          <Card className="border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-warning" />
                Документы на рассмотрении
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-2xl font-bold text-foreground">{pendingDocs}</div>
              <p className="text-xs text-muted-foreground">Документов ожидают проверку</p>
              <Link href="/documents" className="text-xs text-primary hover:text-primary/80 font-medium">
                Перейти к документам →
              </Link>
            </CardContent>
          </Card>

          {/* Priority Shipments */}
          <Card className="border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-error" />
                Приоритетные поставки
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {urgentShipments.slice(0, 3).map((s) => {
                const cfg = shipmentStatusConfig[s.status];
                return (
                  <Link
                    key={s.id}
                    href={`/shipments/${s.id}`}
                    className="flex items-center justify-between rounded-lg p-2.5 hover:bg-secondary transition-colors group"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-mono font-semibold text-primary group-hover:underline">
                        {s.referenceNumber}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {s.supplier.name}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </CardContent>
          </Card>

          {/* Upcoming ETAs */}
          <Card className="border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Ожидаемые прибытия
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {upcomingETAs.slice(0, 3).map((s) => {
                return (
                  <Link
                    key={s.id}
                    href={`/shipments/${s.id}`}
                    className="flex items-center justify-between rounded-lg p-2.5 hover:bg-secondary transition-colors group"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-mono font-semibold text-primary group-hover:underline">
                        {s.referenceNumber}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        → {s.route.destination}
                      </div>
                    </div>
                    <div className="text-xs font-medium shrink-0 ml-2 text-right text-foreground">
                      {formatDate(s.eta)}
                    </div>
                  </Link>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}

"use client";

import React from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { ShipmentsTable } from "@/components/shipments/shipments-table";
import { ShipmentFilters } from "@/components/shipments/shipment-filters";
import { useAppStore } from "@/store/app-store";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { Package, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

function ShipmentsContent() {
  const searchParams = useSearchParams();
  const { setShipmentSearch, shipments, shipmentSearch, shipmentStatusFilter } = useAppStore();

  useEffect(() => {
    const q = searchParams.get("search");
    if (q) setShipmentSearch(q);
  }, [searchParams, setShipmentSearch]);

  const filteredCount = shipments.filter((s) => {
    const matchesSearch =
      !shipmentSearch ||
      s.referenceNumber.toLowerCase().includes(shipmentSearch.toLowerCase()) ||
      s.supplier.name.toLowerCase().includes(shipmentSearch.toLowerCase());
    const matchesStatus =
      shipmentStatusFilter === "all" || s.status === shipmentStatusFilter;
    return matchesSearch && matchesStatus;
  }).length;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3">
              <Package className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-3xl font-bold text-foreground">Поставки</h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Управление и отслеживание всех международных поставок
                </p>
              </div>
            </div>
          </div>
          <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" />
            Новая поставка
          </Button>
        </div>

        {/* Filters */}
        <ShipmentFilters />

        {/* Table */}
        <ShipmentsTable />
      </div>
    </AppLayout>
  );
}

export default function ShipmentsPage() {
  return (
    <React.Suspense fallback={<AppLayout><div className="flex items-center justify-center h-64 text-muted-foreground">Загрузка...</div></AppLayout>}>
      <ShipmentsContent />
    </React.Suspense>
  );
}


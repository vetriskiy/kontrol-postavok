"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AppLayout } from "@/components/layout/app-layout";
import { DocumentsTable } from "@/components/documents/documents-table";
import { DocumentFilters } from "@/components/documents/document-filters";
import { DocumentUpload } from "@/components/documents/document-upload";
import { useAppStore } from "@/store/app-store";
import { FileText, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";

function DocumentsContent() {
  const searchParams = useSearchParams();
  const shipmentFilter = searchParams.get("shipment") || undefined;
  const { documents } = useAppStore();
  const [uploadOpen, setUploadOpen] = useState(false);

  const stats = {
    total: documents.length,
    pending: documents.filter((d) => d.status === "pending").length,
    approved: documents.filter((d) => d.status === "approved").length,
    rejected: documents.filter((d) => d.status === "rejected").length,
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-3xl font-bold text-foreground">Документы</h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Управление документами поставок и отслеживание статусов
                </p>
              </div>
            </div>
          </div>
          <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                <Upload className="h-4 w-4" />
                Загрузить документы
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Загрузить документы
                </DialogTitle>
              </DialogHeader>
              <DocumentUpload defaultShipmentId={shipmentFilter} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Всего", value: stats.total, color: "text-foreground" },
            {
              label: "На рассмотрении",
              value: stats.pending,
              color: "text-warning",
            },
            {
              label: "Одобрено",
              value: stats.approved,
              color: "text-success",
            },
            {
              label: "Отклонено",
              value: stats.rejected,
              color: "text-error",
            },
          ].map((stat) => (
            <Card key={stat.label} className="border-border hover:shadow-sm transition-shadow">
              <CardContent className="p-4">
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        {!shipmentFilter && <DocumentFilters />}

        {/* Table */}
        <DocumentsTable shipmentFilter={shipmentFilter} />
      </div>
    </AppLayout>
  );
}

export default function DocumentsPage() {
  return (
    <React.Suspense
      fallback={
        <AppLayout>
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            Загрузка...
          </div>
        </AppLayout>
      }
    >
      <DocumentsContent />
    </React.Suspense>
  );
}


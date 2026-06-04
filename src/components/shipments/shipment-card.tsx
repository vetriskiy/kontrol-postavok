"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Package,
  MapPin,
  Calendar,
  FileText,
  DollarSign,
  Tag,
  User,
  Container,
  Weight,
  Layers,
  Ship,
  AlertCircle,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { StatusTimeline } from "./status-timeline";
import { shipmentStatusConfig, priorityConfig, documentTypeConfig, documentStatusConfig } from "@/lib/status-config";
import { employees, documents } from "@/lib/mock-data";
import { formatDate, formatCurrency, formatWeight } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { cn } from "@/lib/utils";
import type { Shipment } from "@/types";

interface ShipmentCardProps {
  shipment: Shipment;
}

const transportModeIcons = {
  sea: Ship,
  air: AlertCircle,
  rail: Package,
  truck: Package,
  multimodal: Layers,
};

export function ShipmentCard({ shipment }: ShipmentCardProps) {
  const router = useRouter();
  const { updateShipmentStatus } = useAppStore();
  const statusCfg = shipmentStatusConfig[shipment.status];
  const priorityCfg = priorityConfig[shipment.priority];
  const assignedEmp = employees.find((e) => e.id === shipment.assignedTo);
  const shipmentDocs = documents.filter((d) => d.shipmentId === shipment.id);
  const TransportIcon = transportModeIcons[shipment.route.transportMode] || Ship;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/shipments")}
            className="h-9 w-9"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-xl font-bold font-mono">{shipment.referenceNumber}</h1>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
                  statusCfg.bgColor,
                  statusCfg.color
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", statusCfg.dotColor)} />
                {statusCfg.label}
              </span>
              <span className={cn("text-xs font-semibold uppercase", priorityCfg.color)}>
                {priorityCfg.label} Priority
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              {shipment.supplier.name} · {shipment.route.origin} → {shipment.route.destination}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/documents?shipment=${shipment.id}`)}
          >
            <FileText className="h-4 w-4 mr-1.5" />
            Documents ({shipmentDocs.length})
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="cargo">Cargo Details</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="financials">Financials</TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Supplier Info */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  Supplier
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="font-medium">{shipment.supplier.name}</div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {shipment.supplier.city}, {shipment.supplier.country}
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <User className="h-3.5 w-3.5" />
                  {shipment.supplier.contactPerson}
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Phone className="h-3.5 w-3.5" />
                  {shipment.supplier.email}
                </div>
              </CardContent>
            </Card>

            {/* Route */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <TransportIcon className="h-4 w-4 text-muted-foreground" />
                  Route & Transport
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="space-y-1">
                  <div className="flex items-start gap-1">
                    <div className="h-2 w-2 rounded-full bg-green-500 mt-1.5 shrink-0" />
                    <div>
                      <div className="text-xs text-muted-foreground">Origin</div>
                      <div className="font-medium">{shipment.route.origin}</div>
                    </div>
                  </div>
                  {shipment.route.via && shipment.route.via.length > 0 && (
                    <div className="flex items-start gap-1 pl-1">
                      <div className="flex flex-col items-center gap-0.5">
                        {shipment.route.via.map((v, i) => (
                          <div key={i} className="text-xs text-muted-foreground">— {v}</div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-1">
                    <div className="h-2 w-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                    <div>
                      <div className="text-xs text-muted-foreground">Destination</div>
                      <div className="font-medium">{shipment.route.destination}</div>
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Mode: <span className="font-medium text-foreground capitalize">{shipment.route.transportMode}</span></span>
                  <span>Incoterms: <span className="font-medium text-foreground">{shipment.incoterms}</span></span>
                </div>
              </CardContent>
            </Card>

            {/* Dates */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ETD</span>
                  <span className="font-medium">{formatDate(shipment.etd)}</span>
                </div>
                {shipment.atd && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">ATD</span>
                    <span className="font-medium text-green-600 dark:text-green-400">{formatDate(shipment.atd)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ETA</span>
                  <span className="font-medium">{formatDate(shipment.eta)}</span>
                </div>
                {shipment.ata && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">ATA</span>
                    <span className="font-medium text-green-600 dark:text-green-400">{formatDate(shipment.ata)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Created</span>
                  <span>{formatDate(shipment.createdAt)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Container */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Container className="h-4 w-4 text-muted-foreground" />
                  Container
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="font-mono text-base font-bold">{shipment.container.number}</div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Type</span>
                  <Badge variant="outline" className="text-xs">{shipment.container.type}</Badge>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Seal No.</span>
                  <span className="font-mono text-xs">{shipment.container.sealNumber}</span>
                </div>
              </CardContent>
            </Card>

            {/* Cargo Summary */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Layers className="h-4 w-4 text-muted-foreground" />
                  Cargo Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="font-medium text-sm">{shipment.cargo.description}</div>
                <div className="text-xs text-muted-foreground">HS Code: {shipment.cargo.hsCode}</div>
                <Separator />
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <div className="text-muted-foreground">Quantity</div>
                    <div className="font-medium">{shipment.cargo.quantity.toLocaleString()} {shipment.cargo.unit}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Weight</div>
                    <div className="font-medium">{formatWeight(shipment.cargo.weightKg)}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Volume</div>
                    <div className="font-medium">{shipment.cargo.volumeCbm} CBM</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Value</div>
                    <div className="font-medium">{formatCurrency(shipment.cargo.valueUsd)}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Assignment & Tags */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  Assignment & Tags
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {assignedEmp && (
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                      {assignedEmp.initials}
                    </div>
                    <div>
                      <div className="font-medium">{assignedEmp.name}</div>
                      <div className="text-xs text-muted-foreground">{assignedEmp.role}</div>
                    </div>
                  </div>
                )}
                <Separator />
                <div className="flex flex-wrap gap-1.5">
                  {shipment.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      <Tag className="h-2.5 w-2.5 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
                {shipment.notes && (
                  <>
                    <Separator />
                    <p className="text-xs text-muted-foreground italic">{shipment.notes}</p>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Timeline */}
        <TabsContent value="timeline" className="mt-4">
          <Card>
            <CardContent className="pt-6">
              <StatusTimeline shipment={shipment} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Cargo Details */}
        <TabsContent value="cargo" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Cargo Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Description</label>
                    <p className="mt-1 font-medium">{shipment.cargo.description}</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">HS Code</label>
                    <p className="mt-1 font-mono font-medium">{shipment.cargo.hsCode}</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Incoterms</label>
                    <p className="mt-1 font-medium">{shipment.incoterms}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Quantity", value: `${shipment.cargo.quantity.toLocaleString()} ${shipment.cargo.unit}`, icon: Layers },
                    { label: "Weight", value: formatWeight(shipment.cargo.weightKg), icon: Weight },
                    { label: "Volume", value: `${shipment.cargo.volumeCbm} CBM`, icon: Container },
                    { label: "Cargo Value", value: formatCurrency(shipment.cargo.valueUsd), icon: DollarSign },
                  ].map((item) => (
                    <Card key={item.label} className="bg-muted/30">
                      <CardContent className="p-4">
                        <item.icon className="h-4 w-4 text-muted-foreground mb-2" />
                        <div className="text-lg font-bold">{item.value}</div>
                        <div className="text-xs text-muted-foreground">{item.label}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Documents */}
        <TabsContent value="documents" className="mt-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Attached Documents</CardTitle>
                <Link href={`/documents?shipment=${shipment.id}`}>
                  <Button variant="outline" size="sm">
                    Manage Documents
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {shipmentDocs.length === 0 ? (
                  <p className="text-muted-foreground text-sm py-8 text-center">No documents attached</p>
                ) : (
                  shipmentDocs.map((doc) => {
                    const typeCfg = documentTypeConfig[doc.type];
                    const statusCfg = documentStatusConfig[doc.status];
                    return (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted/30 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                            <FileText className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <div className="text-sm font-medium">{typeCfg.label}</div>
                            <div className="text-xs text-muted-foreground">{doc.fileName}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge
                            variant={
                              doc.status === "approved" ? "success" :
                              doc.status === "pending" ? "warning" :
                              doc.status === "rejected" ? "destructive" : "outline"
                            }
                            className="text-xs"
                          >
                            {statusCfg.label}
                          </Badge>
                          {doc.aiClassified && (
                            <Badge variant="info" className="text-xs">AI</Badge>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financials */}
        <TabsContent value="financials" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Financial Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { label: "Cargo Value", value: shipment.cargo.valueUsd, highlight: false },
                  { label: "Freight Cost", value: shipment.freightCost, highlight: false },
                  ...(shipment.customsCost ? [{ label: "Customs & Duties", value: shipment.customsCost, highlight: false }] : []),
                  ...(shipment.totalCost ? [{ label: "Total Cost", value: shipment.totalCost, highlight: true }] : []),
                ].map((item) => (
                  <div
                    key={item.label}
                    className={cn(
                      "flex items-center justify-between py-2",
                      item.highlight ? "border-t pt-3 mt-2" : "border-b"
                    )}
                  >
                    <span className={cn("text-sm", item.highlight ? "font-semibold" : "text-muted-foreground")}>
                      {item.label}
                    </span>
                    <span className={cn("font-semibold", item.highlight ? "text-lg text-primary" : "")}>
                      {formatCurrency(item.value)}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

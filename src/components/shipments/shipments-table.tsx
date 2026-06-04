"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  ArrowUpDown,
  MapPin,
  Container,
  Calendar,
  FileText,
  MoreHorizontal,
  Eye,
} from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { formatDate, formatCurrency } from "@/lib/utils";
import { shipmentStatusConfig, priorityConfig } from "@/lib/status-config";
import { employees } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Shipment } from "@/types";

const PAGE_SIZE = 10;

type SortField = "referenceNumber" | "supplier" | "status" | "eta" | "priority" | "value";
type SortDir = "asc" | "desc";

export function ShipmentsTable() {
  const router = useRouter();
  const { shipments, shipmentSearch, shipmentStatusFilter, shipmentPriorityFilter } = useAppStore();
  const [page, setPage] = useState(1);
  const [sortField, setSortField] = useState<SortField>("referenceNumber");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const filtered = useMemo(() => {
    let list = [...shipments];

    if (shipmentSearch) {
      const q = shipmentSearch.toLowerCase();
      list = list.filter(
        (s) =>
          s.referenceNumber.toLowerCase().includes(q) ||
          s.supplier.name.toLowerCase().includes(q) ||
          s.route.origin.toLowerCase().includes(q) ||
          s.route.destination.toLowerCase().includes(q) ||
          s.container.number.toLowerCase().includes(q) ||
          s.cargo.description.toLowerCase().includes(q)
      );
    }

    if (shipmentStatusFilter !== "all") {
      list = list.filter((s) => s.status === shipmentStatusFilter);
    }

    if (shipmentPriorityFilter !== "all") {
      list = list.filter((s) => s.priority === shipmentPriorityFilter);
    }

    list.sort((a, b) => {
      let aVal: string | number = "";
      let bVal: string | number = "";

      switch (sortField) {
        case "referenceNumber":
          aVal = a.referenceNumber;
          bVal = b.referenceNumber;
          break;
        case "supplier":
          aVal = a.supplier.name;
          bVal = b.supplier.name;
          break;
        case "status":
          aVal = shipmentStatusConfig[a.status].step;
          bVal = shipmentStatusConfig[b.status].step;
          break;
        case "eta":
          aVal = a.eta;
          bVal = b.eta;
          break;
        case "priority":
          const pOrder = { urgent: 4, high: 3, normal: 2, low: 1 };
          aVal = pOrder[a.priority];
          bVal = pOrder[b.priority];
          break;
        case "value":
          aVal = a.cargo.valueUsd;
          bVal = b.cargo.valueUsd;
          break;
      }

      if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return list;
  }, [shipments, shipmentSearch, shipmentStatusFilter, shipmentPriorityFilter, sortField, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
    setPage(1);
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="h-3.5 w-3.5 ml-1 text-muted-foreground/50" />;
    return sortDir === "asc" ? (
      <ChevronUp className="h-3.5 w-3.5 ml-1 text-primary" />
    ) : (
      <ChevronDown className="h-3.5 w-3.5 ml-1 text-primary" />
    );
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border bg-card overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary">
              <TableHead
                className="cursor-pointer hover:text-foreground select-none"
                onClick={() => handleSort("referenceNumber")}
              >
                <div className="flex items-center">
                  № поставки <SortIcon field="referenceNumber" />
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer hover:text-foreground select-none"
                onClick={() => handleSort("supplier")}
              >
                <div className="flex items-center">
                  Поставщик <SortIcon field="supplier" />
                </div>
              </TableHead>
              <TableHead>Маршрут</TableHead>
              <TableHead
                className="cursor-pointer hover:text-foreground select-none"
                onClick={() => handleSort("status")}
              >
                <div className="flex items-center">
                  Статус <SortIcon field="status" />
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer hover:text-foreground select-none"
                onClick={() => handleSort("priority")}
              >
                <div className="flex items-center">
                  Приоритет <SortIcon field="priority" />
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer hover:text-foreground select-none"
                onClick={() => handleSort("eta")}
              >
                <div className="flex items-center">
                  ОДП <SortIcon field="eta" />
                </div>
              </TableHead>
              <TableHead
                className="cursor-pointer hover:text-foreground select-none"
                onClick={() => handleSort("value")}
              >
                <div className="flex items-center">
                  Стоимость <SortIcon field="value" />
                </div>
              </TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginated.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                  Нет поставок, соответствующих вашим фильтрам.
                </TableCell>
              </TableRow>
            ) : (
              paginated.map((shipment) => {
                const statusCfg = shipmentStatusConfig[shipment.status];
                const empAssigned = employees.find((e) => e.id === shipment.assignedTo);
                const priorityCfg = priorityConfig[shipment.priority];

                return (
                  <TableRow
                    key={shipment.id}
                    className="cursor-pointer group hover:bg-secondary/30 transition-colors"
                    onClick={() => router.push(`/shipments/${shipment.id}`)}
                  >
                    <TableCell>
                      <div className="space-y-0.5">
                        <div className="font-mono text-sm font-semibold text-primary group-hover:underline">
                          {shipment.referenceNumber}
                        </div>
                        <div className="flex items-center gap-1">
                          <Container className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground font-mono">
                            {shipment.container.number}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium truncate max-w-[160px]">
                          {shipment.supplier.name}
                        </div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {shipment.supplier.country}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs space-y-0.5">
                        <div className="font-medium truncate max-w-[150px]">{shipment.route.origin}</div>
                        <div className="text-muted-foreground">→ {shipment.route.destination}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${statusCfg.bgColor} ${statusCfg.color}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${statusCfg.dotColor}`} />
                        {statusCfg.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={`text-xs font-semibold ${priorityCfg.color}`}>
                        {priorityCfg.label}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                        {formatDate(shipment.eta)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-medium">
                        {formatCurrency(shipment.cargo.valueUsd)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {shipment.cargo.weightKg.toLocaleString()}кг
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div
                        className="flex items-center justify-end gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Link href={`/shipments/${shipment.id}`}>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Eye className="h-3.5 w-3.5" />
                          </Button>
                        </Link>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-3.5 w-3.5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => router.push(`/shipments/${shipment.id}`)}>
                              <Eye className="mr-2 h-3.5 w-3.5" />
                              Просмотр деталей
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => router.push(`/documents?shipment=${shipment.id}`)}>
                              <FileText className="mr-2 h-3.5 w-3.5" />
                              Просмотр документов
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Показано {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} из{" "}
            {filtered.length} поставок
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Назад
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }
                return (
                  <Button
                    key={pageNum}
                    variant={page === pageNum ? "default" : "outline"}
                    size="sm"
                    className="w-8 h-8 p-0"
                    onClick={() => setPage(pageNum)}
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              Далее
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

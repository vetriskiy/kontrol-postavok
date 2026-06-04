"use client";

import React, { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  MoreHorizontal,
  Sparkles,
  Download,
  User,
} from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { formatDate, formatDateTime } from "@/lib/utils";
import { documentTypeConfig, documentStatusConfig } from "@/lib/status-config";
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";

const PAGE_SIZE = 15;

const statusIcons = {
  approved: <CheckCircle className="h-3.5 w-3.5 text-green-500" />,
  pending: <Clock className="h-3.5 w-3.5 text-yellow-500" />,
  rejected: <XCircle className="h-3.5 w-3.5 text-red-500" />,
  expired: <Clock className="h-3.5 w-3.5 text-muted-foreground" />,
};

export function DocumentsTable({ shipmentFilter }: { shipmentFilter?: string }) {
  const {
    documents,
    documentSearch,
    documentTypeFilter,
    documentStatusFilter,
    updateDocumentStatus,
  } = useAppStore();
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = [...documents];

    if (shipmentFilter) {
      list = list.filter((d) => d.shipmentId === shipmentFilter);
    }

    if (documentSearch) {
      const q = documentSearch.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.fileName.toLowerCase().includes(q) ||
          d.shipmentRef.toLowerCase().includes(q) ||
          documentTypeConfig[d.type].label.toLowerCase().includes(q)
      );
    }

    if (documentTypeFilter !== "all") {
      list = list.filter((d) => d.type === documentTypeFilter);
    }

    if (documentStatusFilter !== "all") {
      list = list.filter((d) => d.status === documentStatusFilter);
    }

    return list.sort(
      (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
  }, [documents, documentSearch, documentTypeFilter, documentStatusFilter, shipmentFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-4">
      <div className="rounded-lg border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30">
              <TableHead>Document</TableHead>
              <TableHead>Shipment</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Uploaded By</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginated.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                  No documents found.
                </TableCell>
              </TableRow>
            ) : (
              paginated.map((doc) => {
                const typeCfg = documentTypeConfig[doc.type];
                const statusCfg = documentStatusConfig[doc.status];
                const uploader = employees.find((e) => e.id === doc.uploadedBy);
                const approver = doc.approvedBy
                  ? employees.find((e) => e.id === doc.approvedBy)
                  : null;

                return (
                  <TableRow key={doc.id} className="group">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <FileText className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm font-medium flex items-center gap-1.5">
                            {typeCfg.shortLabel}
                            {doc.aiClassified && (
                              <span title="AI Classified">
                                <Sparkles className="h-3 w-3 text-primary" />
                              </span>
                            )}
                            {doc.version > 1 && (
                              <span className="text-xs text-muted-foreground">v{doc.version}</span>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground truncate max-w-[180px]">
                            {doc.fileName}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {(doc.fileSize / 1024 / 1024).toFixed(1)} MB
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/shipments/${doc.shipmentId}`}
                        className="text-sm font-mono text-primary hover:underline"
                      >
                        {doc.shipmentRef}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{typeCfg.label}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        {statusIcons[doc.status]}
                        <Badge
                          variant={statusCfg.variant as any}
                          className="text-xs"
                        >
                          {statusCfg.label}
                        </Badge>
                      </div>
                      {approver && doc.approvedAt && (
                        <div className="text-xs text-muted-foreground mt-0.5">
                          by {approver.name}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                          {uploader?.initials || "?"}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {uploader?.name || "Unknown"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs">
                        <div>{formatDate(doc.uploadedAt)}</div>
                        {doc.notes && (
                          <div className="text-red-500 text-[10px] mt-0.5 truncate max-w-[100px]">
                            {doc.notes}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-3.5 w-3.5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Download className="mr-2 h-3.5 w-3.5" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {doc.status === "pending" && (
                              <>
                                <DropdownMenuItem
                                  className="text-green-600 focus:text-green-600"
                                  onClick={() => updateDocumentStatus(doc.id, "approved")}
                                >
                                  <CheckCircle className="mr-2 h-3.5 w-3.5" />
                                  Approve
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="text-destructive focus:text-destructive"
                                  onClick={() => updateDocumentStatus(doc.id, "rejected")}
                                >
                                  <XCircle className="mr-2 h-3.5 w-3.5" />
                                  Reject
                                </DropdownMenuItem>
                              </>
                            )}
                            {doc.status === "rejected" && (
                              <DropdownMenuItem
                                onClick={() => updateDocumentStatus(doc.id, "pending")}
                              >
                                <Clock className="mr-2 h-3.5 w-3.5" />
                                Request Resubmission
                              </DropdownMenuItem>
                            )}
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
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of{" "}
            {filtered.length} documents
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum = i + 1;
                if (totalPages > 5) {
                  if (page <= 3) pageNum = i + 1;
                  else if (page >= totalPages - 2) pageNum = totalPages - 4 + i;
                  else pageNum = page - 2 + i;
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
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

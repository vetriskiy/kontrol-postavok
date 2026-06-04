"use client";

import React from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppStore } from "@/store/app-store";
import { documentTypeConfig } from "@/lib/status-config";

export function DocumentFilters() {
  const {
    documentSearch,
    documentTypeFilter,
    documentStatusFilter,
    setDocumentSearch,
    setDocumentTypeFilter,
    setDocumentStatusFilter,
  } = useAppStore();

  const hasFilters =
    documentSearch !== "" ||
    documentTypeFilter !== "all" ||
    documentStatusFilter !== "all";

  const clearFilters = () => {
    setDocumentSearch("");
    setDocumentTypeFilter("all");
    setDocumentStatusFilter("all");
  };

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <div className="relative flex-1 min-w-[200px] max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search documents..."
          value={documentSearch}
          onChange={(e) => setDocumentSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <Select value={documentTypeFilter} onValueChange={setDocumentTypeFilter}>
        <SelectTrigger className="w-[180px]">
          <SlidersHorizontal className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
          <SelectValue placeholder="Document Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          {Object.entries(documentTypeConfig).map(([key, val]) => (
            <SelectItem key={key} value={key}>
              {val.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={documentStatusFilter} onValueChange={setDocumentStatusFilter}>
        <SelectTrigger className="w-[150px]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Statuses</SelectItem>
          <SelectItem value="pending">Pending Review</SelectItem>
          <SelectItem value="approved">Approved</SelectItem>
          <SelectItem value="rejected">Rejected</SelectItem>
          <SelectItem value="expired">Expired</SelectItem>
        </SelectContent>
      </Select>

      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="text-muted-foreground hover:text-foreground gap-1"
        >
          <X className="h-3.5 w-3.5" />
          Clear
        </Button>
      )}
    </div>
  );
}

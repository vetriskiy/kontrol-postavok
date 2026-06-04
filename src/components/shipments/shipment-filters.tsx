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
import { shipmentStatusConfig } from "@/lib/status-config";

export function ShipmentFilters() {
  const {
    shipmentSearch,
    shipmentStatusFilter,
    shipmentPriorityFilter,
    setShipmentSearch,
    setShipmentStatusFilter,
    setShipmentPriorityFilter,
  } = useAppStore();

  const hasFilters =
    shipmentSearch !== "" ||
    shipmentStatusFilter !== "all" ||
    shipmentPriorityFilter !== "all";

  const clearFilters = () => {
    setShipmentSearch("");
    setShipmentStatusFilter("all");
    setShipmentPriorityFilter("all");
  };

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <div className="relative flex-1 min-w-[200px] max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search shipments..."
          value={shipmentSearch}
          onChange={(e) => setShipmentSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <Select value={shipmentStatusFilter} onValueChange={setShipmentStatusFilter}>
        <SelectTrigger className="w-[160px]">
          <SlidersHorizontal className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Statuses</SelectItem>
          {Object.entries(shipmentStatusConfig).map(([key, val]) => (
            <SelectItem key={key} value={key}>
              {val.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={shipmentPriorityFilter} onValueChange={setShipmentPriorityFilter}>
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Priorities</SelectItem>
          <SelectItem value="urgent">Urgent</SelectItem>
          <SelectItem value="high">High</SelectItem>
          <SelectItem value="normal">Normal</SelectItem>
          <SelectItem value="low">Low</SelectItem>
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

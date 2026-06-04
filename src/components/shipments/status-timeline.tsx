"use client";

import React from "react";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { shipmentStatusConfig } from "@/lib/status-config";
import { employees } from "@/lib/mock-data";
import type { Shipment } from "@/types";

const allSteps = [
  "order_placed",
  "production",
  "ready_to_ship",
  "shipped",
  "in_transit",
  "customs",
  "warehouse",
  "completed",
] as const;

interface StatusTimelineProps {
  shipment: Shipment;
}

export function StatusTimeline({ shipment }: StatusTimelineProps) {
  const currentStep = shipmentStatusConfig[shipment.status].step;

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="relative">
        <div className="flex justify-between mb-2">
          {allSteps.map((step, idx) => {
            const cfg = shipmentStatusConfig[step];
            const isDone = cfg.step < currentStep;
            const isCurrent = step === shipment.status;
            const isFuture = cfg.step > currentStep;

            return (
              <div key={step} className="flex flex-col items-center flex-1">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border-2 z-10 relative transition-all",
                    isDone
                      ? "border-primary bg-primary text-white"
                      : isCurrent
                      ? `border-2 ${cfg.dotColor.replace("bg-", "border-")} bg-background ring-2 ring-offset-2 ring-offset-background ${cfg.dotColor.replace("bg-", "ring-")}`
                      : "border-border bg-background text-muted-foreground"
                  )}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : isCurrent ? (
                    <div className={cn("h-3 w-3 rounded-full", cfg.dotColor)} />
                  ) : (
                    <Circle className="h-4 w-4" />
                  )}
                </div>
                {idx < allSteps.length - 1 && (
                  <div
                    className={cn(
                      "absolute top-4 h-0.5 transition-all",
                      `left-[${(100 / allSteps.length) * (idx + 0.5)}%]`,
                      isDone ? "bg-primary" : "bg-border"
                    )}
                    style={{
                      left: `calc(${(100 / allSteps.length) * idx + 100 / allSteps.length / 2}% + 16px)`,
                      width: `calc(${100 / allSteps.length}% - 32px)`,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
        {/* Labels */}
        <div className="flex mt-1">
          {allSteps.map((step) => {
            const cfg = shipmentStatusConfig[step];
            const isDone = cfg.step < currentStep;
            const isCurrent = step === shipment.status;

            return (
              <div key={step} className="flex-1 text-center">
                <span
                  className={cn(
                    "text-[10px] font-medium leading-tight",
                    isCurrent
                      ? cfg.color
                      : isDone
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                >
                  {cfg.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* History */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
          Status History
        </h4>
        <div className="space-y-0">
          {[...shipment.statusHistory]
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((entry, idx) => {
              const cfg = shipmentStatusConfig[entry.status];
              const emp = employees.find((e) => e.id === entry.updatedBy);
              const isFirst = idx === 0;

              return (
                <div key={`${entry.status}-${idx}`} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "h-7 w-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold",
                        isFirst
                          ? `${cfg.bgColor} ${cfg.color}`
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {isFirst ? (
                        <div className={cn("h-2.5 w-2.5 rounded-full", cfg.dotColor)} />
                      ) : (
                        <div className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                      )}
                    </div>
                    {idx < shipment.statusHistory.length - 1 && (
                      <div className="w-px flex-1 bg-border my-1" style={{ minHeight: "20px" }} />
                    )}
                  </div>
                  <div className="pb-4 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={cn(
                          "text-sm font-medium",
                          isFirst ? cfg.color : "text-foreground"
                        )}
                      >
                        {cfg.label}
                      </span>
                      {isFirst && (
                        <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", cfg.bgColor, cfg.color)}>
                          Current
                        </span>
                      )}
                    </div>
                    {entry.note && (
                      <p className="text-xs text-muted-foreground mt-0.5">{entry.note}</p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {formatDate(entry.date)}
                      </span>
                      {emp && (
                        <>
                          <span className="text-xs text-muted-foreground">by</span>
                          <span className="text-xs font-medium">{emp.name}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}

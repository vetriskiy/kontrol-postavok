"use client";

import React from "react";
import Link from "next/link";
import { formatDateTime } from "@/lib/utils";
import { historyEntries, employees } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowRight, GitCommit, FileText, Activity, Database } from "lucide-react";

const categoryConfig = {
  status: { icon: Activity, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-900/20" },
  document: { icon: FileText, color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-900/20" },
  data: { icon: Database, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-900/20" },
  system: { icon: GitCommit, color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-900/20" },
};

const recentEntries = [...historyEntries]
  .sort((a, b) => new Date(b.performedAt).getTime() - new Date(a.performedAt).getTime())
  .slice(0, 12);

export function RecentActivity() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
            <CardDescription>Latest changes across all shipments</CardDescription>
          </div>
          <Link
            href="/history"
            className="text-xs text-primary hover:text-primary/80 flex items-center gap-1"
          >
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[400px]">
          <div className="px-6 pb-4 space-y-0">
            {recentEntries.map((entry, idx) => {
              const emp = employees.find((e) => e.id === entry.performedBy);
              const catConfig = categoryConfig[entry.category];
              const Icon = catConfig.icon;

              return (
                <div key={entry.id} className="relative">
                  {idx < recentEntries.length - 1 && (
                    <div className="absolute left-[19px] top-8 bottom-0 w-px bg-border" />
                  )}
                  <div className="flex gap-3 py-3">
                    <div className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${catConfig.bg} z-10`}>
                      <Icon className={`h-4 w-4 ${catConfig.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium">{entry.action}</span>
                        <Link
                          href={`/shipments/${entry.shipmentId}`}
                          className="text-xs text-primary hover:underline font-mono"
                        >
                          {entry.shipmentRef}
                        </Link>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                        {entry.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <Avatar className="h-4 w-4">
                          <AvatarFallback className="text-[8px] bg-primary/10 text-primary">
                            {emp?.initials || "??"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-muted-foreground">
                          {emp?.name || "Unknown"}
                        </span>
                        <span className="text-xs text-muted-foreground">·</span>
                        <span className="text-xs text-muted-foreground">
                          {formatDateTime(entry.performedAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

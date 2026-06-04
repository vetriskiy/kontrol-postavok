"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/layout/app-layout";
import { historyEntries, employees } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  History,
  Search,
  Activity,
  FileText,
  Database,
  GitCommit,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const categoryConfig = {
  status: { icon: Activity, color: "text-blue-700", bg: "bg-blue-50", label: "Статус" },
  document: { icon: FileText, color: "text-success", bg: "bg-success/10", label: "Документ" },
  data: { icon: Database, color: "text-purple-700", bg: "bg-purple-50", label: "Данные" },
  system: { icon: GitCommit, color: "text-orange-700", bg: "bg-orange-50", label: "Система" },
};

const PAGE_SIZE = 20;

export default function HistoryPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = [...historyEntries].sort(
      (a, b) => new Date(b.performedAt).getTime() - new Date(a.performedAt).getTime()
    );

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (e) =>
          e.action.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.shipmentRef.toLowerCase().includes(q)
      );
    }

    if (categoryFilter !== "all") {
      list = list.filter((e) => e.category === categoryFilter);
    }

    return list;
  }, [search, categoryFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-3">
            <History className="h-6 w-6 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-foreground">История</h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                Полный журнал аудита всех действий на платформе
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Поиск по истории..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9"
            />
          </div>
          <Select
            value={categoryFilter}
            onValueChange={(v) => {
              setCategoryFilter(v);
              setPage(1);
            }}
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Категория" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все категории</SelectItem>
              <SelectItem value="status">Смена статуса</SelectItem>
              <SelectItem value="document">Документы</SelectItem>
              <SelectItem value="data">Обновления данных</SelectItem>
              <SelectItem value="system">Система</SelectItem>
            </SelectContent>
          </Select>
          <span className="text-sm text-muted-foreground">
            {filtered.length} записей
          </span>
        </div>

        {/* Timeline */}
        <div className="space-y-0">
          {paginated.map((entry, idx) => {
            const catCfg = categoryConfig[entry.category];
            const Icon = catCfg.icon;
            const emp = employees.find((e) => e.id === entry.performedBy);
            const isLast = idx === paginated.length - 1;

            return (
              <div key={entry.id} className="flex gap-4">
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${catCfg.bg} z-10`}>
                    <Icon className={`h-4 w-4 ${catCfg.color}`} />
                  </div>
                  {!isLast && <div className="w-px flex-1 bg-border mt-1 mb-1" style={{ minHeight: "24px" }} />}
                </div>

                {/* Content */}
                <div className="flex-1 pb-4 min-w-0">
                  <Card className="border-border hover:shadow-sm transition-shadow">
                    <CardContent className="p-3">
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-foreground">{entry.action}</span>
                            <Link
                              href={`/shipments/${entry.shipmentId}`}
                              className="text-xs font-mono text-primary hover:underline"
                            >
                              {entry.shipmentRef}
                            </Link>
                            <Badge
                              variant="outline"
                              className={`text-[10px] px-1.5 py-0 ${catCfg.color}`}
                            >
                              {catCfg.label}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {entry.description}
                          </p>
                          {(entry.oldValue || entry.newValue) && (
                            <div className="flex items-center gap-2 mt-1">
                              {entry.oldValue && (
                                <span className="text-xs bg-error/10 text-error px-2 py-0.5 rounded font-mono">
                                  {entry.oldValue}
                                </span>
                              )}
                              {entry.oldValue && entry.newValue && (
                                <span className="text-xs text-muted-foreground">→</span>
                              )}
                              {entry.newValue && (
                                <span className="text-xs bg-success/10 text-success px-2 py-0.5 rounded font-mono">
                                  {entry.newValue}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0 text-right">
                          <div>
                            <div className="text-xs text-muted-foreground">
                              {formatDateTime(entry.performedAt)}
                            </div>
                            {emp && (
                              <div className="flex items-center gap-1 justify-end mt-0.5">
                                <Avatar className="h-4 w-4">
                                  <AvatarFallback className="text-[8px] bg-primary/10 text-primary">
                                    {emp.initials}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-xs text-muted-foreground">{emp.name}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          })}

          {paginated.length === 0 && (
            <div className="py-16 text-center text-muted-foreground">
              История не найдена.
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Показано {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} из{" "}
              {filtered.length} записей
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
              <span className="text-sm text-muted-foreground">
                {page} / {totalPages}
              </span>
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
    </AppLayout>
  );
}

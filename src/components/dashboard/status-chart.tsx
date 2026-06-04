"use client";

import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { shipments } from "@/lib/mock-data";
import { shipmentStatusConfig } from "@/lib/status-config";

const statusCounts = shipments.reduce<Record<string, number>>((acc, s) => {
  acc[s.status] = (acc[s.status] || 0) + 1;
  return acc;
}, {});

const COLORS = [
  "#6366f1", // indigo - order_placed
  "#a855f7", // purple - production
  "#f97316", // orange - ready_to_ship
  "#3b82f6", // blue - shipped
  "#06b6d4", // cyan - in_transit
  "#eab308", // yellow - customs
  "#8b5cf6", // violet - warehouse
  "#22c55e", // green - completed
];

const data = Object.entries(statusCounts).map(([status, count]) => ({
  name: shipmentStatusConfig[status as keyof typeof shipmentStatusConfig]?.label || status,
  value: count,
  status,
}));

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-3 shadow-lg text-sm">
        <p className="font-medium">{payload[0].name}</p>
        <p className="text-muted-foreground">
          Count: <span className="font-semibold text-foreground">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export function StatusChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Status Distribution</CardTitle>
        <CardDescription>Current shipment status breakdown</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="45%"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  stroke="transparent"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(value) => (
                <span className="text-xs text-muted-foreground">{value}</span>
              )}
              iconSize={8}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

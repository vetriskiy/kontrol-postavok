"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const data = [
  { month: "Jul", new: 3, completed: 2, inTransit: 5 },
  { month: "Aug", new: 4, completed: 3, inTransit: 6 },
  { month: "Sep", new: 5, completed: 4, inTransit: 7 },
  { month: "Oct", new: 6, completed: 5, inTransit: 8 },
  { month: "Nov", new: 7, completed: 4, inTransit: 9 },
  { month: "Dec", new: 8, completed: 3, inTransit: 11 },
  { month: "Jan", new: 5, completed: 2, inTransit: 12 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-3 shadow-lg text-sm">
        <p className="font-semibold mb-2">{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.name} className="flex items-center gap-2">
            <div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-muted-foreground capitalize">{entry.name}:</span>
            <span className="font-medium">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function ShipmentsChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Shipment Activity</CardTitle>
        <CardDescription>Monthly overview of shipment flow</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(221.2, 83.2%, 53.3%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(221.2, 83.2%, 53.3%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160, 60%, 45%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(160, 60%, 45%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorInTransit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(30, 80%, 55%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(30, 80%, 55%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(value) =>
                <span className="text-xs capitalize text-muted-foreground">{value}</span>
              }
            />
            <Area
              type="monotone"
              dataKey="new"
              stroke="hsl(221.2, 83.2%, 53.3%)"
              strokeWidth={2}
              fill="url(#colorNew)"
              name="new"
            />
            <Area
              type="monotone"
              dataKey="completed"
              stroke="hsl(160, 60%, 45%)"
              strokeWidth={2}
              fill="url(#colorCompleted)"
              name="completed"
            />
            <Area
              type="monotone"
              dataKey="inTransit"
              stroke="hsl(30, 80%, 55%)"
              strokeWidth={2}
              fill="url(#colorInTransit)"
              name="inTransit"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

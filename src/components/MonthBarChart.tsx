import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { Expense } from "../types/index.ts";

interface MonthBarChartProps {
  expenses: Expense[];
}

interface MonthEntry {
  month: string;
  monthLabel: string;
  amount: number;
}

export default function MonthBarChart({ expenses }: MonthBarChartProps) {
  const data = useMemo<MonthEntry[]>(() => {
    const map = new Map<string, number>();
    for (const e of expenses) {
      const monthKey = e.date.slice(0, 7);
      map.set(monthKey, (map.get(monthKey) ?? 0) + e.amount);
    }
    return Array.from(map.entries())
      .map(([month, amount]) => ({
        month,
        monthLabel: new Date(month + "-01").toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        }),
        amount: parseFloat(amount.toFixed(2)),
      }))
      .sort((a, b) => a.month.localeCompare(b.month));
  }, [expenses]);

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-sm text-muted-foreground">
        Add expenses to see the monthly breakdown
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis
          dataKey="monthLabel"
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `$${v}`}
        />
        <Tooltip
          formatter={(value) => [`$${Number(value ?? 0).toFixed(2)}`, "Total"]}
          contentStyle={{
            borderRadius: "0.5rem",
            border: "1px solid hsl(var(--border))",
            backgroundColor: "hsl(var(--card))",
            fontSize: "0.875rem",
          }}
          labelFormatter={(_, payload) =>
            payload[0]?.payload?.monthLabel ?? ""
          }
        />
        <Bar
          dataKey="amount"
          fill="#3b82f6"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

import { useMemo } from "react";
import type { Expense } from "../types/index.ts";
import { Card, CardContent } from "@/components/ui/card";

interface ExpenseSummaryProps {
  expenses: Expense[];
}

interface StatCardProps {
  label: string;
  value: string;
  icon: string;
  color: string;
}

function StatCard({ label, value, icon, color }: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg text-lg"
            style={{ backgroundColor: color + "20" }}
          >
            {icon}
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {label}
            </p>
            <p className="text-lg font-bold">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const stats = useMemo(() => {
    if (expenses.length === 0) {
      return { total: 0, count: 0, average: 0, highest: 0 };
    }
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const highest = Math.max(...expenses.map((e) => e.amount));
    return {
      total,
      count: expenses.length,
      average: total / expenses.length,
      highest,
    };
  }, [expenses]);

  return (
    <div className="grid grid-cols-2 gap-3">
      <StatCard
        label="Total Spent"
        value={`$${stats.total.toFixed(2)}`}
        icon="💵"
        color="#22c55e"
      />
      <StatCard
        label="Expenses"
        value={stats.count.toString()}
        icon="📊"
        color="#3b82f6"
      />
      <StatCard
        label="Average"
        value={`$${stats.average.toFixed(2)}`}
        icon="📈"
        color="#f97316"
      />
      <StatCard
        label="Highest"
        value={`$${stats.highest.toFixed(2)}`}
        icon="🔝"
        color="#ef4444"
      />
    </div>
  );
}

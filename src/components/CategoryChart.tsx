import { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { Expense, Category } from "../types/index.ts";
import { CATEGORY_COLORS } from "../utils/constants.ts";

interface CategoryChartProps {
  expenses: Expense[];
}

interface ChartEntry {
  name: Category;
  value: number;
  color: string;
}

export default function CategoryChart({ expenses }: CategoryChartProps) {
  const data = useMemo<ChartEntry[]>(() => {
    const map = new Map<Category, number>();
    for (const e of expenses) {
      map.set(e.category, (map.get(e.category) ?? 0) + e.amount);
    }
    return Array.from(map.entries())
      .map(([name, value]) => ({
        name,
        value: parseFloat(value.toFixed(2)),
        color: CATEGORY_COLORS[name],
      }))
      .sort((a, b) => b.value - a.value);
  }, [expenses]);

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-sm text-gray-400 dark:text-gray-500">
        Add expenses to see the breakdown
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => [`$${Number(value).toFixed(2)}`, "Amount"]}
            contentStyle={{
              borderRadius: "0.5rem",
              border: "none",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              fontSize: "0.875rem",
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="space-y-1.5">
        {data.map((entry) => {
          const total = data.reduce((s, d) => s + d.value, 0);
          const pct = total > 0 ? ((entry.value / total) * 100).toFixed(1) : "0";
          return (
            <div key={entry.name} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-gray-600 dark:text-gray-400 truncate">
                  {entry.name}
                </span>
              </div>
              <span className="font-medium text-gray-900 dark:text-gray-100 ml-2">
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

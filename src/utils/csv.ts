import type { Expense } from "../types/index.ts";

function escapeCSV(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function exportToCSV(expenses: Expense[]): void {
  const headers = ["Title", "Amount", "Category", "Date", "Description"];
  const rows = expenses.map((e) => [
    escapeCSV(e.title),
    e.amount.toFixed(2),
    escapeCSV(e.category),
    e.date,
    escapeCSV(e.description),
  ]);

  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `expenses-${new Date().toISOString().split("T")[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

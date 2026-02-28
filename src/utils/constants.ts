import type { Category } from "../types/index.ts";

export const CATEGORY_COLORS: Record<Category, string> = {
  "Food & Dining": "#ef4444",
  Transportation: "#f97316",
  Housing: "#eab308",
  Entertainment: "#22c55e",
  Healthcare: "#06b6d4",
  Shopping: "#3b82f6",
  Education: "#8b5cf6",
  Utilities: "#ec4899",
  Other: "#6b7280",
};

export const CATEGORY_ICONS: Record<Category, string> = {
  "Food & Dining": "🍽️",
  Transportation: "🚗",
  Housing: "🏠",
  Entertainment: "🎬",
  Healthcare: "🏥",
  Shopping: "🛍️",
  Education: "📚",
  Utilities: "⚡",
  Other: "📦",
};

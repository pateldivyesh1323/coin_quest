export const CATEGORIES = [
  "Food & Dining",
  "Transportation",
  "Housing",
  "Entertainment",
  "Healthcare",
  "Shopping",
  "Education",
  "Utilities",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Expense {
  id: string;
  title: string;
  description: string;
  category: Category;
  amount: number;
  date: string;
  createdAt: string;
}

export type ExpenseFormData = Omit<Expense, "id" | "createdAt">;

export interface FilterState {
  search: string;
  category: Category | "All";
  sortBy: "date" | "amount" | "title";
  sortOrder: "asc" | "desc";
  dateFrom: string;
  dateTo: string;
}

export type ExpenseAction =
  | { type: "ADD"; payload: Expense }
  | { type: "EDIT"; payload: Expense }
  | { type: "DELETE"; payload: string }
  | { type: "SET"; payload: Expense[] };

import type { ExpenseFormData } from "../types/index.ts";

export type ValidationErrors = Partial<Record<keyof ExpenseFormData, string>>;

export function validateExpense(data: ExpenseFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.title.trim()) {
    errors.title = "Title is required";
  } else if (data.title.trim().length < 2) {
    errors.title = "Title must be at least 2 characters";
  } else if (data.title.trim().length > 100) {
    errors.title = "Title must be under 100 characters";
  }

  if (data.amount === null || data.amount === undefined || isNaN(data.amount)) {
    errors.amount = "Amount is required";
  } else if (data.amount <= 0) {
    errors.amount = "Amount must be a positive number";
  } else if (!Number.isFinite(data.amount)) {
    errors.amount = "Amount must be a valid number";
  }

  if (!data.category) {
    errors.category = "Category is required";
  }

  if (!data.date) {
    errors.date = "Date is required";
  }

  if (data.description.length > 500) {
    errors.description = "Description must be under 500 characters";
  }

  return errors;
}

export function hasErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

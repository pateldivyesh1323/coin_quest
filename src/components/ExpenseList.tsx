import type { Expense } from "../types/index.ts";
import ExpenseItem from "./ExpenseItem.tsx";
import EmptyState from "./EmptyState.tsx";

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseList({
  expenses,
  onEdit,
  onDelete,
}: ExpenseListProps) {
  if (expenses.length === 0) {
    return <EmptyState />;
  }

  return (
    <div>
      {expenses.map((expense) => (
        <div key={expense.id} className="border-b border-border/60 last:border-b-0">
          <ExpenseItem
            expense={expense}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  );
}

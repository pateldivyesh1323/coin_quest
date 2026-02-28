import { useState } from "react";
import type { Expense } from "../types/index.ts";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "../utils/constants.ts";
import ConfirmDialog from "./ConfirmDialog.tsx";
import { Button } from "@/components/ui/button";
import { PencilIcon, Trash2Icon } from "lucide-react";

interface ExpenseItemProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseItem({
  expense,
  onEdit,
  onDelete,
}: ExpenseItemProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const formattedDate = new Date(expense.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <>
      <div className="group flex items-center gap-2 py-2">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-sm"
          style={{ backgroundColor: CATEGORY_COLORS[expense.category] + "25" }}
        >
          {CATEGORY_ICONS[expense.category]}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium truncate">{expense.title}</span>
            <span
              className="inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-medium text-white shrink-0"
              style={{ backgroundColor: CATEGORY_COLORS[expense.category] }}
            >
              {expense.category}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{formattedDate}</span>
            {expense.description && (
              <span className="truncate max-w-[200px]">{expense.description}</span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <span className="font-semibold text-sm">${expense.amount.toFixed(2)}</span>
          <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => onEdit(expense)}
              title="Edit"
              className="h-7 w-7 text-muted-foreground hover:text-primary"
            >
              <PencilIcon className="size-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setShowConfirm(true)}
              title="Delete"
              className="h-7 w-7 text-muted-foreground hover:text-destructive"
            >
              <Trash2Icon className="size-3.5" />
            </Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={showConfirm}
        title="Delete Expense"
        message={`Delete "${expense.title}"?`}
        onConfirm={() => {
          onDelete(expense.id);
          setShowConfirm(false);
        }}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
}

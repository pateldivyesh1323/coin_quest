import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { useExpenses } from "../context/ExpenseContext.tsx";
import { CATEGORIES } from "../types/index.ts";
import type { Expense, ExpenseFormData, Category } from "../types/index.ts";
import {
  validateExpense,
  hasErrors,
  type ValidationErrors,
} from "../utils/validation.ts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ExpenseFormProps {
  editingExpense: Expense | null;
  onCancelEdit: () => void;
  onExpenseAdded?: (expense: Expense) => void;
}

const emptyForm: ExpenseFormData = {
  title: "",
  description: "",
  category: "" as Category,
  amount: 0,
  date: new Date().toISOString().split("T")[0],
};

export default function ExpenseForm({
  editingExpense,
  onCancelEdit,
  onExpenseAdded,
}: ExpenseFormProps) {
  const { dispatch } = useExpenses();
  const [formData, setFormData] = useState<ExpenseFormData>(emptyForm);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        title: editingExpense.title,
        description: editingExpense.description,
        category: editingExpense.category,
        amount: editingExpense.amount,
        date: editingExpense.date,
      });
      setErrors({});
      setTouched(new Set());
    }
  }, [editingExpense]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    const updated = {
      ...formData,
      [name]: name === "amount" ? (value === "" ? 0 : parseFloat(value)) : value,
    };
    setFormData(updated);

    if (touched.has(name)) {
      const newErrors = validateExpense(updated);
      setErrors((prev) => {
        const copy = { ...prev };
        const key = name as keyof ValidationErrors;
        if (newErrors[key]) {
          copy[key] = newErrors[key];
        } else {
          delete copy[key];
        }
        return copy;
      });
    }
  }

  function handleCategoryChange(value: string) {
    const updated = { ...formData, category: value as Category };
    setFormData(updated);
    if (touched.has("category")) {
      const newErrors = validateExpense(updated);
      setErrors((prev) => {
        const copy = { ...prev };
        if (newErrors.category) {
          copy.category = newErrors.category;
        } else {
          delete copy.category;
        }
        return copy;
      });
    }
  }

  function handleBlur(
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name } = e.target;
    setTouched((prev) => new Set(prev).add(name));
    const newErrors = validateExpense(formData);
    const key = name as keyof ValidationErrors;
    setErrors((prev) => {
      const copy = { ...prev };
      if (newErrors[key]) {
        copy[key] = newErrors[key];
      } else {
        delete copy[key];
      }
      return copy;
    });
  }

  function handleCategoryBlur() {
    setTouched((prev) => new Set(prev).add("category"));
    const newErrors = validateExpense(formData);
    setErrors((prev) => {
      const copy = { ...prev };
      if (newErrors.category) {
        copy.category = newErrors.category;
      } else {
        delete copy.category;
      }
      return copy;
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validateExpense(formData);
    setErrors(validationErrors);
    setTouched(new Set(Object.keys(formData)));

    if (hasErrors(validationErrors)) return;

    if (editingExpense) {
      dispatch({
        type: "EDIT",
        payload: {
          ...editingExpense,
          ...formData,
          title: formData.title.trim(),
          description: formData.description.trim(),
        },
      });
      onCancelEdit();
    } else {
      const newExpense: Expense = {
        id: uuidv4(),
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        createdAt: new Date().toISOString(),
      };
      dispatch({ type: "ADD", payload: newExpense });
      onExpenseAdded?.(newExpense);
    }

    setFormData({
      ...emptyForm,
      date: new Date().toISOString().split("T")[0],
    });
    setErrors({});
    setTouched(new Set());
  }

  function handleCancel() {
    setFormData({
      ...emptyForm,
      date: new Date().toISOString().split("T")[0],
    });
    setErrors({});
    setTouched(new Set());
    onCancelEdit();
  }

  const isEditing = !!editingExpense;
  const hasCategoryError = errors.category && touched.has("category");

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <h2 className="text-lg font-semibold">
        {isEditing ? "Edit Expense" : "Add New Expense"}
      </h2>

      <div className="space-y-2">
        <Label htmlFor="title">
          Title <span className="text-destructive">*</span>
        </Label>
        <Input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="e.g. Grocery shopping"
          aria-invalid={!!(errors.title && touched.has("title"))}
          className={errors.title && touched.has("title") ? "border-destructive" : ""}
        />
        {errors.title && touched.has("title") && (
          <p className="text-xs text-destructive">{errors.title}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">
          Amount ($) <span className="text-destructive">*</span>
        </Label>
        <Input
          id="amount"
          name="amount"
          type="number"
          min={0}
          step={0.01}
          value={formData.amount || ""}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="0.00"
          aria-invalid={!!(errors.amount && touched.has("amount"))}
          className={errors.amount && touched.has("amount") ? "border-destructive" : ""}
        />
        {errors.amount && touched.has("amount") && (
          <p className="text-xs text-destructive">{errors.amount}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">
          Category <span className="text-destructive">*</span>
        </Label>
        <Select
          value={formData.category || "__none__"}
          onValueChange={(v) => handleCategoryChange(v === "__none__" ? "" : v)}
          onOpenChange={(open) => !open && handleCategoryBlur()}
        >
          <SelectTrigger
            id="category"
            className={`w-full ${hasCategoryError ? "border-destructive" : ""}`}
            aria-invalid={!!hasCategoryError}
          >
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="__none__">Select a category</SelectItem>
            {CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {hasCategoryError && (
          <p className="text-xs text-destructive">{errors.category}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="date">
          Date <span className="text-destructive">*</span>
        </Label>
        <Input
          id="date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={!!(errors.date && touched.has("date"))}
          className={errors.date && touched.has("date") ? "border-destructive" : ""}
        />
        {errors.date && touched.has("date") && (
          <p className="text-xs text-destructive">{errors.date}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          rows={3}
          value={formData.description}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Optional details..."
          className={`resize-none ${errors.description && touched.has("description") ? "border-destructive" : ""}`}
          aria-invalid={!!(errors.description && touched.has("description"))}
        />
        {errors.description && touched.has("description") && (
          <p className="text-xs text-destructive">{errors.description}</p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" className="flex-1">
          {isEditing ? "Update Expense" : "Add Expense"}
        </Button>
        {isEditing && (
          <Button type="button" variant="outline" onClick={handleCancel} className="flex-1">
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

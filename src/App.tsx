import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { ToastProvider } from "./context/ToastContext.tsx";
import ToastContainer from "./components/Toast.tsx";
import { ExpenseProvider, useExpenses } from "./context/ExpenseContext.tsx";
import { GameProvider, useGame } from "./context/GameContext.tsx";
import { useTheme } from "./hooks/useTheme.ts";
import type { Expense, FilterState } from "./types/index.ts";
import { exportToCSV } from "./utils/csv.ts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusIcon } from "lucide-react";
import Header from "./components/Header.tsx";
import ExpenseForm from "./components/ExpenseForm.tsx";
import ExpenseSummary from "./components/ExpenseSummary.tsx";
import CategoryChart from "./components/CategoryChart.tsx";
import MonthBarChart from "./components/MonthBarChart.tsx";
import ExpenseFilters from "./components/ExpenseFilters.tsx";
import ExpenseList from "./components/ExpenseList.tsx";
import AchievementPanel from "./components/AchievementPanel.tsx";
import Confetti from "./components/Confetti.tsx";

const DEFAULT_FILTERS: FilterState = {
    search: "",
    category: "All",
    sortBy: "date",
    sortOrder: "desc",
    dateFrom: "",
    dateTo: "",
};

function getToday(): string {
    return new Date().toISOString().split("T")[0];
}

function Dashboard() {
    const { expenses, dispatch } = useExpenses();
    const { theme, toggleTheme } = useTheme();
    const {
        recordExpenseAdded,
        recordExpenseDeleted,
        recordCsvExported,
        level,
    } = useGame();
    const [showConfetti, setShowConfetti] = useState(false);
    const prevLevelRef = useRef(level);

    useEffect(() => {
        if (level > prevLevelRef.current) {
            prevLevelRef.current = level;
            setShowConfetti(true);
            const t = setTimeout(() => setShowConfetti(false), 2500);
            return () => clearTimeout(t);
        }
        prevLevelRef.current = level;
    }, [level]);

    const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
    const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
    const [showMobileForm, setShowMobileForm] = useState(false);

    const filteredExpenses = useMemo(() => {
        let result = [...expenses];

        if (filters.category !== "All") {
            result = result.filter((e) => e.category === filters.category);
        }

        if (filters.search.trim()) {
            const q = filters.search.toLowerCase().trim();
            result = result.filter(
                (e) =>
                    e.title.toLowerCase().includes(q) ||
                    e.description.toLowerCase().includes(q),
            );
        }

        if (filters.dateFrom) {
            result = result.filter((e) => e.date >= filters.dateFrom);
        }
        if (filters.dateTo) {
            result = result.filter((e) => e.date <= filters.dateTo);
        }

        result.sort((a, b) => {
            let cmp = 0;
            switch (filters.sortBy) {
                case "date":
                    const aTime = new Date(a.createdAt).getTime();
                    const bTime = new Date(b.createdAt).getTime();
                    cmp = aTime - bTime;
                    break;
                case "amount":
                    cmp = a.amount - b.amount;
                    break;
                case "title":
                    cmp = a.title.localeCompare(b.title);
                    break;
            }
            return filters.sortOrder === "asc" ? cmp : -cmp;
        });

        return result;
    }, [expenses, filters]);

    const handleExpenseAdded = useCallback(
        (expense: Expense) => {
            const today = getToday();
            const expensesToday =
                expenses.filter(
                    (e) => e.createdAt && e.createdAt.startsWith(today),
                ).length + 1;
            const totalCount = expenses.length + 1;
            recordExpenseAdded(expense, expensesToday, totalCount);
        },
        [expenses, recordExpenseAdded],
    );

    const handleEdit = useCallback((expense: Expense) => {
        setEditingExpense(expense);
        setShowMobileForm(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

    const handleDelete = useCallback(
        (id: string) => {
            dispatch({ type: "DELETE", payload: id });
            recordExpenseDeleted();
        },
        [dispatch, recordExpenseDeleted],
    );

    const handleCancelEdit = useCallback(() => {
        setEditingExpense(null);
    }, []);

    const handleExportCsv = useCallback(() => {
        if (expenses.length === 0) return;
        exportToCSV(expenses);
        recordCsvExported();
    }, [expenses, recordCsvExported]);

    return (
        <div className="min-h-screen bg-background">
            <ToastContainer />
            <Confetti active={showConfetti} />
            <Header
                theme={theme}
                onToggleTheme={toggleTheme}
                onExportCsv={handleExportCsv}
            />

            <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
                <div className="lg:hidden mb-4">
                    <Button
                        onClick={() => setShowMobileForm(!showMobileForm)}
                        className="w-full gap-2"
                    >
                        <PlusIcon className="size-5" />
                        {editingExpense ? "Edit Expense" : "Add Expense"}
                    </Button>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                    <aside
                        className={`w-full lg:w-80 xl:w-96 shrink-0 space-y-6
              ${showMobileForm ? "block" : "hidden"} lg:block`}
                    >
                        <Card>
                            <CardContent className="pt-6">
                                <ExpenseForm
                                    editingExpense={editingExpense}
                                    onCancelEdit={handleCancelEdit}
                                    onExpenseAdded={handleExpenseAdded}
                                />
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Adventurer Stats</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ExpenseSummary expenses={expenses} />
                            </CardContent>
                        </Card>

                        <Card className="border-0 shadow-none">
                            <CardHeader>
                                <CardTitle>Spending by Category</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CategoryChart expenses={expenses} />
                            </CardContent>
                        </Card>

                        <AchievementPanel />
                    </aside>

                    <section className="flex-1 min-w-0 space-y-4">
                        <Card className="border-0 shadow-none bg-transparent">
                            <CardContent className="p-0">
                                <ExpenseFilters
                                    filters={filters}
                                    onChange={setFilters}
                                    totalResults={filteredExpenses.length}
                                />
                            </CardContent>
                        </Card>

                        <Card className="border-0 shadow-none">
                            <CardHeader>
                                <CardTitle>Monthly Expenses</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <MonthBarChart expenses={filteredExpenses} />
                            </CardContent>
                        </Card>

                        <ExpenseList
                            expenses={filteredExpenses}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    </section>
                </div>
            </main>
        </div>
    );
}

export default function App() {
    return (
        <ToastProvider>
            <ExpenseProvider>
                <GameProvider>
                    <Dashboard />
                </GameProvider>
            </ExpenseProvider>
        </ToastProvider>
    );
}

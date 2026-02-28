import { SearchIcon } from "lucide-react";
import { CATEGORIES } from "../types/index.ts";
import type { FilterState } from "../types/index.ts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface ExpenseFiltersProps {
    filters: FilterState;
    onChange: (filters: FilterState) => void;
    totalResults: number;
}

const SORT_OPTIONS = [
    { value: "date-desc", label: "Newest First" },
    { value: "date-asc", label: "Oldest First" },
    { value: "amount-desc", label: "Highest Amount" },
    { value: "amount-asc", label: "Lowest Amount" },
    { value: "title-asc", label: "Title A–Z" },
    { value: "title-desc", label: "Title Z–A" },
] as const;

export default function ExpenseFilters({
    filters,
    onChange,
    totalResults,
}: ExpenseFiltersProps) {
    return (
        <div className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        type="text"
                        placeholder="Search expenses..."
                        value={filters.search}
                        onChange={(e) =>
                            onChange({ ...filters, search: e.target.value })
                        }
                        className="pl-10"
                    />
                </div>

                <Select
                    value={filters.category}
                    onValueChange={(v) =>
                        onChange({
                            ...filters,
                            category: v as FilterState["category"],
                        })
                    }
                >
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="All">All Categories</SelectItem>
                        {CATEGORIES.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                                {cat}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select
                    value={`${filters.sortBy}-${filters.sortOrder}`}
                    onValueChange={(v) => {
                        const [sortBy, sortOrder] = v.split("-") as [
                            FilterState["sortBy"],
                            FilterState["sortOrder"],
                        ];
                        onChange({ ...filters, sortBy, sortOrder });
                    }}
                >
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {SORT_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
                <div className="flex items-center gap-2">
                    <Label
                        htmlFor="date-from"
                        className="text-xs whitespace-nowrap"
                    >
                        From
                    </Label>
                    <Input
                        id="date-from"
                        type="date"
                        value={filters.dateFrom}
                        onChange={(e) =>
                            onChange({ ...filters, dateFrom: e.target.value })
                        }
                        className="w-full sm:w-[140px]"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Label
                        htmlFor="date-to"
                        className="text-xs whitespace-nowrap"
                    >
                        To
                    </Label>
                    <Input
                        id="date-to"
                        type="date"
                        value={filters.dateTo}
                        onChange={(e) =>
                            onChange({ ...filters, dateTo: e.target.value })
                        }
                        className="w-full sm:w-[140px]"
                    />
                </div>
                {(filters.dateFrom || filters.dateTo) && (
                    <button
                        type="button"
                        onClick={() =>
                            onChange({ ...filters, dateFrom: "", dateTo: "" })
                        }
                        className="text-xs text-muted-foreground hover:text-foreground underline"
                    >
                        Clear dates
                    </button>
                )}
            </div>

            <p className="text-xs text-muted-foreground">
                Showing {totalResults} expense{totalResults !== 1 ? "s" : ""}
                {filters.category !== "All" && (
                    <>
                        {" "}
                        in{" "}
                        <span className="font-medium">{filters.category}</span>
                    </>
                )}
                {filters.search && (
                    <>
                        {" "}
                        matching "
                        <span className="font-medium">{filters.search}</span>"
                    </>
                )}
                {(filters.dateFrom || filters.dateTo) && (
                    <>
                        {" "}
                        from{" "}
                        <span className="font-medium">
                            {filters.dateFrom || "..."} to{" "}
                            {filters.dateTo || "..."}
                        </span>
                    </>
                )}
            </p>
        </div>
    );
}

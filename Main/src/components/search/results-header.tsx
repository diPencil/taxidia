"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useApp } from "@/contexts/app-context";

interface ResultsHeaderProps {
  total: number;
  sortBy: string;
  onSortChange: (sortBy: string) => void;
}

const sortOptions = [
  { value: "price-low", label: "search.sort.priceLow" },
  { value: "price-high", label: "search.sort.priceHigh" },
  { value: "distance", label: "search.sort.distance" },
  { value: "rating", label: "search.sort.rating" },
];

export function ResultsHeader({ total, sortBy, onSortChange }: ResultsHeaderProps) {
  const { t } = useApp();

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between rounded-xl">
      <div className="text-sm text-muted-foreground">
        {t("search.totalResults") ?? "Total results"}:{" "}
        <span className="font-semibold text-foreground">{total}</span>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">
          {t("search.sortBy") ?? "Sort by"}
        </span>
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="h-9 w-48 text-sm">
            <SelectValue placeholder={t("search.sortBy") ?? "Sort by"} />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {t(option.label) ?? option.value}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

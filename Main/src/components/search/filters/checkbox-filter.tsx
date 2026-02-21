import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

export interface RatingOption {
  value: string;
  label: string;
  count: number;
}

interface CheckboxFilterProps {
  options: FilterOption[];
  selected: string[];
  onChange: (values: string[]) => void;
  showMoreLimit?: number;
}

export function CheckboxFilter({
  options,
  selected,
  onChange,
  showMoreLimit = 5,
}: CheckboxFilterProps) {
  const [showAll, setShowAll] = useState(false);
  
  const displayedOptions = showAll
    ? options
    : options.slice(0, showMoreLimit);
  
  const hasMore = options.length > showMoreLimit;

  const handleToggle = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  return (
    <div className="space-y-2">
      {displayedOptions.map((option) => (
        <div
          key={option.value}
          className="flex items-center justify-between space-x-2"
        >
          <div className="flex items-center space-x-2 flex-1">
            <Checkbox
              id={`filter-${option.value}`}
              checked={selected.includes(option.value)}
              onCheckedChange={() => handleToggle(option.value)}
            />
            <label
              htmlFor={`filter-${option.value}`}
              className="text-sm cursor-pointer flex-1"
            >
              {option.label}
            </label>
          </div>
          <span className="text-xs text-muted-foreground">
            {option.count}
          </span>
        </div>
      ))}
      {hasMore && (
        <Button
          variant="link"
          size="sm"
          onClick={() => setShowAll(!showAll)}
          className="h-auto p-0 text-xs"
        >
          {showAll ? "Show less" : `Show more (${options.length - showMoreLimit})`}
        </Button>
      )}
    </div>
  );
}


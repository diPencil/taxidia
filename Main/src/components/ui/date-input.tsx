import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

interface DateInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "value" | "onChange"
  > {
  label?: string;
  error?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (e: { target: { value: string } }) => void;
}

const DateInput = React.forwardRef<HTMLInputElement, DateInputProps>(
  (
    { label, error, className, value, defaultValue, onChange, ...props },
    ref
  ) => {
    const [open, setOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState<string>("");

    // Get the current value (controlled by parent or internal state)
    const getCurrentValue = () => {
      if (value !== undefined) return value; // Controlled component
      if (selectedValue) return selectedValue; // Internal state
      if (defaultValue) return defaultValue; // Default prop
      return format(new Date(), "yyyy-MM-dd"); // Today's date as fallback
    };

    const currentValue = getCurrentValue();

    // Convert string value to Date object
    const selectedDate = currentValue ? new Date(currentValue) : undefined;

    // Format date for display
    const displayValue = selectedDate
      ? format(selectedDate, "MMM dd, yyyy")
      : "";

    const handleDateSelect = (date: Date | undefined) => {
      if (date) {
        // Convert date to YYYY-MM-DD format for form compatibility
        const formattedDate = format(date, "yyyy-MM-dd");

        // Update internal state if not controlled
        if (value === undefined) {
          setSelectedValue(formattedDate);
        }

        // Call onChange if provided
        if (onChange) {
          onChange({ target: { value: formattedDate } });
        }
      } else {
        // Handle clearing the date
        if (value === undefined) {
          setSelectedValue("");
        }

        if (onChange) {
          onChange({ target: { value: "" } });
        }
      }
      setOpen(false);
    };

    return (
      <div className="relative">
        <label className="absolute left-3 top-1 text-sm pointer-events-none z-10" style={{ fontFamily: "var(--e-global-typography-text-font-family)", fontWeight: "var(--e-global-typography-text-font-weight)" }}>
          {label}
        </label>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                "h-12 pt-8 w-full justify-start text-left font-normal",
                "bg-background text-sm shadow-xs transition-colors",
                "focus:border-ring focus:ring-ring/50 focus:ring-[3px] outline-none rounded-md",
                "px-3 py-1 text-base text-left",
                error && "border-red-500 focus:ring-red-500/20",
                !displayValue && "text-muted-foreground",
                className
              )}
            >
              <span className="truncate absolute bottom-1">
                {displayValue || "Select date"}
              </span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto p-0 shadow-lg border"
            align="start"
            sideOffset={8}
          >
            <Calendar
              selected={selectedDate}
              onSelect={handleDateSelect}
              disabled={(date: Date) =>
                date < new Date(new Date().setHours(0, 0, 0, 0))
              }
            />
          </PopoverContent>
        </Popover>
        {/* Hidden input for form compatibility */}
        <input ref={ref} type="hidden" value={currentValue || ""} {...props} />
      </div>
    );
  }
);

DateInput.displayName = "DateInput";

export { DateInput };

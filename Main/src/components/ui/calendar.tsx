"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface CalendarProps {
  selected?: Date;
  onSelect?: (date: Date | undefined) => void;
  disabled?: (date: Date) => boolean;
  className?: string;
}

const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
  ({ selected, onSelect, disabled, className }, ref) => {
    const [currentMonth, setCurrentMonth] = React.useState(new Date());

    const today = new Date();
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    // Generate calendar days
    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const handlePreviousMonth = () => {
      setCurrentMonth(new Date(year, month - 1, 1));
    };

    const handleNextMonth = () => {
      setCurrentMonth(new Date(year, month + 1, 1));
    };

    const handleDateClick = (date: Date) => {
      if (disabled && disabled(date)) return;
      onSelect?.(date);
    };

    const isToday = (date: Date) => {
      return date.toDateString() === today.toDateString();
    };

    const isSelected = (date: Date) => {
      return selected && date.toDateString() === selected.toDateString();
    };

    const isDisabled = (date: Date) => {
      return disabled ? disabled(date) : false;
    };

    return (
      <div ref={ref} className={cn("p-4 rounded-lg", className)}>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handlePreviousMonth}
            className="h-8 w-8 p-0 hover:bg-accent hover:text-accent-foreground rounded-md"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <h2 className="text-base font-semibold text-foreground">
            {monthNames[month]} {year}
          </h2>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleNextMonth}
            className="h-8 w-8 p-0 hover:bg-accent hover:text-accent-foreground rounded-md"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((date, index) => {
            if (!date) {
              return <div key={index} className="h-10 w-10" />;
            }

            return (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                onClick={() => handleDateClick(date)}
                disabled={isDisabled(date)}
                className={cn(
                  "h-10 w-10 p-0 font-normal rounded-md transition-colors",
                  "hover:bg-primary hover:text-primary-foreground",
                  isSelected(date) &&
                    "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground font-semibold",
                  isDisabled(date) &&
                    "text-muted-foreground opacity-30 cursor-not-allowed hover:bg-transparent"
                )}
              >
                {date.getDate()}
              </Button>
            );
          })}
        </div>
      </div>
    );
  }
);

Calendar.displayName = "Calendar";

export { Calendar };

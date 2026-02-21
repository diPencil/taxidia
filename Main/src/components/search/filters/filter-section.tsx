import { ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FilterSectionProps {
  title: string;
  children: ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
  collapsible?: boolean;
  isHasHeader?: boolean;
}

export function FilterSection({
  title,
  children,
  isOpen = true,
  onToggle,
  collapsible = false,
  isHasHeader = true,
}: FilterSectionProps) {
  return (
    <div className="pb-4 mb-4">
      {isHasHeader && (
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-sm">{title}</h3>
          {collapsible && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              className="h-6 w-6 p-0"
            >
              {isOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
      )}
      {isOpen && <div className="space-y-2">{children}</div>}
    </div>
  );
}

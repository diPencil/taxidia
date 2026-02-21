"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SearchFiltersSidebar } from "./search-filters-sidebar";
import type { SearchFilters } from "@/lib/hooks/useSearchFilters";
import type { FilterOption } from "./filters/checkbox-filter";

interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: SearchFilters;
  filterCounts: {
    propertyTypes: FilterOption[];
    districts: FilterOption[];
    hotelChains: FilterOption[];
    hotelAmenities: FilterOption[];
    roomAmenities: FilterOption[];
    accommodationFeatures: FilterOption[];
    placesOfInterest: FilterOption[];
    bedTypes: FilterOption[];
    starRatings: FilterOption[];
    reviewRatings: { value: string; label: string; count: number }[];
    meals: FilterOption[];
    payments: FilterOption[];
    numberOfRooms: FilterOption[];
  };
  updateFilter: <K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K]
  ) => void;
  resetFilters: () => void;
  resultCount: number;
}

export function MobileFilterDrawer({
  isOpen,
  onClose,
  filters,
  filterCounts,
  updateFilter,
  resetFilters,
  resultCount,
}: MobileFilterDrawerProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-full sm:w-96 p-0 flex flex-col">
        <SheetHeader className="px-4 pt-4 pb-2 border-b">
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <SearchFiltersSidebar
            filters={filters}
            filterCounts={filterCounts}
            updateFilter={updateFilter}
            resetFilters={resetFilters}
            onClose={onClose}
          />
        </div>

        <SheetFooter className="px-4 py-3 border-t bg-background">
          <div className="w-full flex gap-2">
            <Button
              variant="outline"
              onClick={resetFilters}
              className="flex-1"
            >
              Reset
            </Button>
            <Button onClick={onClose} className="flex-1">
              Show {resultCount} Result{resultCount !== 1 ? "s" : ""}
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}


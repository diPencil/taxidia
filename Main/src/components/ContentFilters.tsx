import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DateInput } from "@/components/ui/date-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Filter, X } from "lucide-react";

interface ContentFiltersProps {
  type: "blogs" | "destinations" | "packages";
  filters: any;
  onFiltersChange: (filters: any) => void;
  onReset: () => void;
}

export function ContentFilters({
  type,
  filters,
  onFiltersChange,
  onReset,
}: ContentFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024); // lg breakpoint
    };

    // Check on mount
    checkScreenSize();

    // Add event listener
    window.addEventListener("resize", checkScreenSize);

    // Cleanup
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Auto-open on large screens
  useEffect(() => {
    if (isLargeScreen) {
      setIsOpen(false);
    }
  }, [isLargeScreen]);

  const handleFilterChange = (key: string, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value,
      page: 1, // Reset to first page when filters change
    });
  };

  const renderBlogFilters = () => (
    <div className="space-y-3 w-full">
      <div>
        <Label htmlFor="search">Search</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            id="search"
            placeholder="Search blogs..."
            value={filters.search || ""}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="pl-10 "
          />
        </div>
      </div>

      <div>
        <Label htmlFor="category">Category</Label>
        <Select
          value={filters.category || ""}
          onValueChange={(value) =>
            handleFilterChange("category", value || undefined)
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Beaches">Beaches</SelectItem>
            <SelectItem value="Budget Travel">Budget Travel</SelectItem>
            <SelectItem value="Southeast Asia">Southeast Asia</SelectItem>
            <SelectItem value="Safety">Safety</SelectItem>
            <SelectItem value="Solo Travel">Solo Travel</SelectItem>
            <SelectItem value="Winter Sports">Winter Sports</SelectItem>
            <SelectItem value="Skiing">Skiing</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <DateInput
          label="From Date"
          placeholder="Select start date"
          value={filters.from || ""}
          onChange={(e) =>
            handleFilterChange("from", e.target.value || undefined)
          }
        />
        <DateInput
          label="To Date"
          placeholder="Select end date"
          value={filters.to || ""}
          onChange={(e) =>
            handleFilterChange("to", e.target.value || undefined)
          }
        />
      </div>
    </div>
  );

  const renderDestinationFilters = () => (
    <div className="space-y-3">
      <div>
        <Label htmlFor="search">Search</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            id="search"
            placeholder="Search destinations..."
            value={filters.search || ""}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="country">Country</Label>
        <Select
          value={filters.country || ""}
          onValueChange={(value) =>
            handleFilterChange("country", value || undefined)
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="All countries" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="France">France</SelectItem>
            <SelectItem value="Japan">Japan</SelectItem>
            <SelectItem value="UAE">UAE</SelectItem>
            <SelectItem value="USA">USA</SelectItem>
            <SelectItem value="Indonesia">Indonesia</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="region">Region</Label>
        <Select
          value={filters.region || ""}
          onValueChange={(value) =>
            handleFilterChange("region", value || undefined)
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="All regions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Western Europe">Western Europe</SelectItem>
            <SelectItem value="East Asia">East Asia</SelectItem>
            <SelectItem value="Middle East">Middle East</SelectItem>
            <SelectItem value="North America">North America</SelectItem>
            <SelectItem value="Southeast Asia">Southeast Asia</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  const renderPackageFilters = () => (
    <div className="space-y-3">
      <div>
        <Label htmlFor="search">Search</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            id="search"
            placeholder="Search packages..."
            value={filters.search || ""}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div>
        <Label>Price Range</Label>
        <div className="px-3 mt-3">
          <Slider
            value={[filters.price_min || 0, filters.price_max || 1000]}
            onValueChange={([min, max]) => {
              handleFilterChange("price_min", min);
              handleFilterChange("price_max", max);
            }}
            max={1000}
            min={0}
            step={50}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-1 mb-2">
            <span>${filters.price_min || 0}</span>
            <span>${filters.price_max || 1000}</span>
          </div>
        </div>
      </div>

      <div>
        <Label>Duration (Days)</Label>
        <div className="px-3 mt-3">
          <Slider
            value={[filters.duration_min || 1, filters.duration_max || 14]}
            onValueChange={([min, max]) => {
              handleFilterChange("duration_min", min);
              handleFilterChange("duration_max", max);
            }}
            max={14}
            min={1}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-1 mb-2">
            <span>{filters.duration_min || 1} days</span>
            <span>{filters.duration_max || 14} days</span>
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="destination">Destination</Label>
        <Input
          id="destination"
          placeholder="Filter by destination..."
          value={filters.destination || ""}
          onChange={(e) => handleFilterChange("destination", e.target.value)}
        />
      </div>
    </div>
  );

  const renderFilters = () => {
    switch (type) {
      case "blogs":
        return renderBlogFilters();
      case "destinations":
        return renderDestinationFilters();
      case "packages":
        return renderPackageFilters();
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Mobile/Tablet: Collapsible filters */}
      {!isLargeScreen && (
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2"
          >
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        </div>
      )}

      {/* Desktop: Always visible sidebar filters */}
      {isLargeScreen && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Filter {type.charAt(0).toUpperCase() + type.slice(1)}
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        </div>
      )}

      {/* Filter content - show if open on mobile or always on desktop */}
      {(isOpen || isLargeScreen) && (
        <Card>
          {!isLargeScreen && (
            <CardHeader>
              <CardTitle className="text-lg">
                Filter {type.charAt(0).toUpperCase() + type.slice(1)}
              </CardTitle>
            </CardHeader>
          )}
          <CardContent className={isLargeScreen ? "pt-6" : ""}>
            {renderFilters()}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

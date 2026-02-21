"use client";

import { useState } from "react";
import { usePackages } from "@/lib/hooks/usePackages";
import { PackageFilters } from "@/lib/types/content";
import { PackageCard } from "@/components/PackageCard";
import { ContentFilters } from "@/components/ContentFilters";
import { Pagination } from "@/components/Pagination";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Grid, List } from "lucide-react";

export default function PackagesPage() {
  const [filters, setFilters] = useState<PackageFilters>({
    page: 1,
    per_page: 4,
  });
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading, error } = usePackages(filters);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters((prev) => ({
      ...prev,
      search: searchQuery || undefined,
      page: 1,
    }));
  };

  const handleFiltersChange = (newFilters: PackageFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleReset = () => {
    setFilters({
      page: 1,
      per_page: 4,
    });
    setSearchQuery("");
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2
            className="text-2xl font-bold text-foreground mb-4"
            style={{
              fontFamily: "var(--e-global-typography-primary-font-family)",
              fontWeight: "var(--e-global-typography-primary-font-weight)",
            }}
          >
            Error Loading Packages
          </h2>
          <p
            className="text-muted-foreground mb-4"
            style={{
              fontFamily: "var(--e-global-typography-text-font-family)",
              fontWeight: "var(--e-global-typography-text-font-weight)",
            }}
          >
            {error}
          </p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="sticky top-8">
              <ContentFilters
                type="packages"
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onReset={handleReset}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Search and View Controls */}
            <div className="mb-6 space-y-4">
              <div className="flex items-center justify-between">
                <div
                  className="text-base text-muted-foreground"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  {data ? (
                    <>
                      Showing {data.pagination.from}-{data.pagination.to} of{" "}
                      {data.pagination.total} packages
                    </>
                  ) : (
                    "Loading..."
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="lg"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="lg"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Packages Grid/List */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-muted rounded-lg mb-4 aspect-video"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-4 bg-muted rounded w-1/2"></div>
                      <div className="h-4 bg-muted rounded w-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : data && data.data.length > 0 ? (
              <>
                <div
                  className={
                    viewMode === "grid"
                      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                      : "space-y-6"
                  }
                >
                  {data.data.map((packageData) => (
                    <div key={packageData.id}>
                      <PackageCard packageData={packageData} />
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {data.pagination.last_page > 1 && (
                  <div className="mt-6">
                    <Pagination
                      pagination={data.pagination}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8 md:py-12">
                <h3
                  className="text-lg font-semibold text-foreground mb-3"
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  No packages found
                </h3>
                <p
                  className="text-muted-foreground mb-6"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Try adjusting your search or filter criteria
                </p>
                <Button onClick={handleReset}>Clear Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

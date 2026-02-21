"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useSearchStore } from "@/lib/stores/searchStore";
import { SearchForm } from "@/components/SearchForm";
import { ResultCard } from "@/components/ResultCard";
import { Filters } from "@/components/Filters";
import { MapPanel } from "@/components/MapPanel";
import { AdsBanner } from "@/components/AdsBanner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search as SearchIcon, Map, Filter } from "lucide-react";
import { mockHotels } from "@/lib/data/mockData";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);
  const [showMapMobile, setShowMapMobile] = useState(false);
  const [sortBy, setSortBy] = useState<
    "price_low" | "price_high" | "rating" | "distance"
  >("price_low");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [activeFilters, setActiveFilters] = useState<any>({});

  // For now use mock data client-side
  const hotels = mockHotels;

  // Static facet counts from mock data
  const facets = useMemo(() => {
    const byCount = (arr: string[]) =>
      arr.reduce<Record<string, number>>((acc, v) => {
        acc[v] = (acc[v] || 0) + 1;
        return acc;
      }, {});

    const propertyType: Record<string, number> = {};
    const districts: Record<string, number> = {};
    const chains: Record<string, number> = {};
    const placesOfInterest: Record<string, number> = {};
    const facilitiesAtHotel: Record<string, number> = {};
    const facilitiesInRoom: Record<string, number> = {};
    const bedTypes: Record<string, number> = {};
    const meals: Record<string, number> = {};

    hotels.forEach((h) => {
      if (h.propertyType)
        propertyType[h.propertyType] = (propertyType[h.propertyType] || 0) + 1;
      if (h.district) districts[h.district] = (districts[h.district] || 0) + 1;
      if (h.chain) chains[h.chain] = (chains[h.chain] || 0) + 1;
      h.placesOfInterest?.forEach((p) => {
        placesOfInterest[p] = (placesOfInterest[p] || 0) + 1;
      });
      h.facilitiesAtHotel?.forEach((f) => {
        facilitiesAtHotel[f] = (facilitiesAtHotel[f] || 0) + 1;
      });
      h.facilitiesInRoom?.forEach((f) => {
        facilitiesInRoom[f] = (facilitiesInRoom[f] || 0) + 1;
      });
      h.rooms.forEach((r) => {
        if (r.bedType) bedTypes[r.bedType] = (bedTypes[r.bedType] || 0) + 1;
        if (r.mealPlan) meals[r.mealPlan] = (meals[r.mealPlan] || 0) + 1;
      });
    });

    const numRooms: Record<string, number> = {};
    hotels.forEach((h) => {
      const bucket = !h.numRooms
        ? "1"
        : `${Math.min(6, Math.max(1, Math.round((h.numRooms || 1) / 60)))}`;
      numRooms[bucket] = (numRooms[bucket] || 0) + 1;
    });

    return {
      propertyType,
      districts,
      chains,
      placesOfInterest,
      facilitiesAtHotel,
      facilitiesInRoom,
      bedTypes,
      meals,
      numRooms,
    };
  }, [hotels]);

  const filteredAndSorted = useMemo(() => {
    let list = [...hotels];
    // favorites filter placeholder (when wired to store)
    if (favoritesOnly) {
      list = list.filter(() => false);
    }
    // price range, stars, etc. would be applied here from activeFilters

    switch (sortBy) {
      case "price_high":
        list.sort(
          (a, b) => (b.rooms[0]?.price || 0) - (a.rooms[0]?.price || 0)
        );
        break;
      case "rating":
        list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "distance":
        list.sort((a, b) => (a.distance || 0) - (b.distance || 0));
        break;
      default:
        list.sort(
          (a, b) => (a.rooms[0]?.price || 0) - (b.rooms[0]?.price || 0)
        );
    }
    return list;
  }, [hotels, sortBy, favoritesOnly, activeFilters]);

  const handleFilterChange = (filters: any) => {
    setActiveFilters(filters);
  };

  const FiltersAny = Filters as any;

  // Prevent background scroll when mobile overlays/sheets are open
  useEffect(() => {
    const shouldLock = showFiltersMobile || showMapMobile;
    const original = document.body.style.overflow;
    if (shouldLock) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = original;
    };
  }, [showFiltersMobile, showMapMobile]);

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop grid: 75% content, 25% map */}
      <div className="max-w-full">
        <div className="hidden md:grid grid-cols-10 gap-1">
          <div className="col-span-7">
            {/* Left inner grid: 30% filters, 70% results */}
            <div className="grid grid-cols-7 gap-2 my-2">
              <div className="col-span-2 my-2">
                <div className="space-y-2 sticky top-6 px-2">
                  <Card>
                    <CardContent className="p-4">
                      <FiltersAny
                        onFilterChange={handleFilterChange}
                        facets={facets}
                      />
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="col-span-5 my-2">
                {/* results header */}
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h1
                      className="text-2xl font-bold text-gray-900"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-primary-font-family)",
                        fontWeight:
                          "var(--e-global-typography-primary-font-weight)",
                      }}
                    >
                      {filteredAndSorted.length} hotels found
                    </h1>
                    <p
                      className="text-sm text-gray-600"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-text-font-family)",
                        fontWeight:
                          "var(--e-global-typography-text-font-weight)",
                      }}
                    >
                      {searchParams.get("destination") || ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                    >
                      <option value="price_low">Price (Low to High)</option>
                      <option value="price_high">Price (High to Low)</option>
                      <option value="distance">Nearest to center</option>
                      <option value="rating">User rating</option>
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <AdsBanner tier="banner" />
                </div>

                <div className="space-y-4">
                  {filteredAndSorted.map((hotel) => (
                    <ResultCard key={hotel.id} hotel={hotel} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <aside className="col-span-1 sticky top-6 h-[calc(100vh-4rem)]">
            <MapPanel hotels={filteredAndSorted} className="h-full" />
          </aside>
        </div>

        {/* Mobile: action bar + list; map in overlay */}
        <div className="md:hidden">
          <div className="sticky top-0 z-10 bg-white py-2 pt-[env(safe-area-inset-top)] flex items-center gap-2 border-b">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setShowFiltersMobile(true)}
            >
              <Filter className="w-4 h-4 mr-2" /> Filters
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setShowMapMobile(true)}
            >
              <Map className="w-4 h-4 mr-2" /> Map
            </Button>
          </div>

          <div className="py-3">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm text-gray-600">
                {filteredAndSorted.length} hotels
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                <option value="price_low">Price (Low to High)</option>
                <option value="price_high">Price (High to Low)</option>
                <option value="distance">Nearest to center</option>
                <option value="rating">User rating</option>
              </select>
            </div>

            <div className="mb-3">
              <AdsBanner tier="banner" />
            </div>

            <div className="space-y-3">
              {filteredAndSorted.map((hotel) => (
                <ResultCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          </div>

          {showFiltersMobile && (
            <div
              className="fixed inset-0 z-50 bg-black/50"
              onClick={() => setShowFiltersMobile(false)}
            >
              <div
                className="absolute bottom-0 left-0 right-0 bg-white rounded-t-xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))] max-h-[85vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold">Filters</div>
                  <Button
                    variant="ghost"
                    onClick={() => setShowFiltersMobile(false)}
                  >
                    Close
                  </Button>
                </div>
                <Filters onFilterChange={handleFilterChange} />
                <div className="mt-3 flex gap-2">
                  <Button
                    className="flex-1"
                    onClick={() => setShowFiltersMobile(false)}
                  >
                    Apply
                  </Button>
                </div>
              </div>
            </div>
          )}

          {showMapMobile && (
            <div className="fixed inset-0 z-50 bg-white flex flex-col">
              <div className="p-3 pt-[env(safe-area-inset-top)] flex items-center justify-between border-b">
                <Button
                  variant="secondary"
                  onClick={() => setShowMapMobile(false)}
                >
                  <SearchIcon className="w-4 h-4 mr-2" /> Back to list
                </Button>
              </div>
              <div className="flex-1">
                <MapPanel hotels={filteredAndSorted} className="h-full" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



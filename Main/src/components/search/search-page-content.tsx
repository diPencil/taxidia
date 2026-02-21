// @ts-nocheck
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Sparkles, Map, X, SlidersHorizontal } from "lucide-react";
import { SearchFiltersSidebar } from "./search-filters-sidebar";
import { SearchSummary } from "./search-summary";
import { ResultsHeader } from "./results-header";
import HotelResultCard from "./hotel-result-card";
import { Pagination } from "./pagination";
import { ResultSkeleton } from "./result-skeleton";
import { RealMap } from "./real-map";
import { useApp } from "@/contexts/app-context";
import { useFavorites } from "@/contexts/favorites-context";
import { useMobile } from "@/hooks/use-mobile";
import { mockHotels } from "@/lib/hotel-data";
import {
  buildSearchUrl,
  filterHotels,
  parseSearchUrl,
  sortResults,
} from "@/lib/search-utils";
import type { HotelCard } from "@/lib/types";
import type { SearchFilters as ParsedSearchFilters } from "@/lib/types";
import type { SortOption } from "./filters/sort-dropdown";

const RESULTS_PER_PAGE = 5;
const SEARCH_TYPE = "hotels";

interface ExtendedSearchFilters {
  sortBy: SortOption;
  favoritesOnly: boolean;
  priceRange: [number, number];
  propertyTypes: string[];
  starRatings: number[];
  distanceRange: [number, number];
  nearMetro: boolean;
  hotelAmenities: string[];
  roomAmenities: string[];
  accommodationFeatures: string[];
  meals: string[];
  payments: string[];
  numberOfRooms: string[];
  bedTypes: string[];
  districts: string[];
  placesOfInterest: string[];
  subwayStations: string[];
  hotelChains: string[];
  reviewRating: string;
  hotelName: string;
}

const defaultFilters: ExtendedSearchFilters = {
  sortBy: "popular",
  favoritesOnly: false,
  priceRange: [0, 1000],
  propertyTypes: [],
  starRatings: [],
  distanceRange: [0, 50],
  nearMetro: false,
  hotelAmenities: [],
  roomAmenities: [],
  accommodationFeatures: [],
  meals: [],
  payments: [],
  numberOfRooms: [],
  bedTypes: [],
  districts: [],
  placesOfInterest: [],
  subwayStations: [],
  hotelChains: [],
  reviewRating: "any",
  hotelName: "",
};

const mapSortOptionFromQuery = (
  sortBy?: ParsedSearchFilters["sortBy"]
): SortOption => {
  switch (sortBy) {
    case "price-low":
      return "price-asc";
    case "price-high":
      return "price-desc";
    case "distance":
      return "distance-asc";
    case "rating":
      return "rating-desc";
    default:
      return "popular";
  }
};

const mapSortOptionToQuery = (
  sortBy: SortOption
): ParsedSearchFilters["sortBy"] => {
  switch (sortBy) {
    case "price-asc":
      return "price-low";
    case "price-desc":
      return "price-high";
    case "distance-asc":
      return "distance";
    case "rating-desc":
      return "rating";
    case "popular":
    default:
      return "price-low";
  }
};

const mapParsedFilters = (
  parsed?: Partial<ParsedSearchFilters>
): Partial<ExtendedSearchFilters> => {
  if (!parsed) return {};

  return {
    sortBy: mapSortOptionFromQuery(parsed.sortBy),
    priceRange: [parsed.priceRange?.min ?? 0, parsed.priceRange?.max ?? 1000],
    starRatings: parsed.starRating ?? [],
    favoritesOnly: false,
    propertyTypes: parsed.propertyType ?? [],
    distanceRange: [
      parsed.distanceFromCenter?.min ?? 0,
      parsed.distanceFromCenter?.max ?? 50,
    ],
    nearMetro: parsed.nearMetro ?? false,
    hotelAmenities: parsed.facilities?.hotel ?? [],
    roomAmenities: parsed.facilities?.room ?? [],
    accommodationFeatures: parsed.accommodationFeatures ?? [],
    meals: parsed.meals ?? [],
    payments: parsed.payments ?? [],
    numberOfRooms:
      parsed.numberOfRooms != null ? [String(parsed.numberOfRooms)] : [],
    bedTypes: parsed.bedTypes ?? [],
    districts: parsed.districts ?? [],
    placesOfInterest: parsed.landmarks ?? [],
    hotelChains: parsed.brands ?? [],
    reviewRating: parsed.ratingByReviews ?? "any",
    hotelName: parsed.hotelName ?? "",
  };
};

const convertFiltersToQuery = (
  filters: ExtendedSearchFilters
): Partial<ParsedSearchFilters> => {
  const [priceMin, priceMax] = filters.priceRange;
  const [distanceMin, distanceMax] = filters.distanceRange;

  return {
    sortBy: mapSortOptionToQuery(filters.sortBy),
    priceRange: { min: priceMin, max: priceMax },
    starRating: filters.starRatings,
    distanceFromCenter: { min: distanceMin, max: distanceMax },
    nearMetro: filters.nearMetro,
    facilities: {
      hotel: filters.hotelAmenities,
      room: filters.roomAmenities,
    },
    accommodationFeatures: filters.accommodationFeatures,
    propertyType: filters.propertyTypes,
    meals: filters.meals,
    payments: filters.payments,
    bedTypes: filters.bedTypes,
    districts: filters.districts,
    landmarks: filters.placesOfInterest,
    brands: filters.hotelChains,
    hotelName: filters.hotelName || undefined,
    ratingByReviews:
      filters.reviewRating !== "any" ? filters.reviewRating : undefined,
  };
};

export function SearchPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { t } = useApp();
  const { favorites, isFavorite } = useFavorites();
  const isMobile = useMobile();

  const parsed = useMemo(() => parseSearchUrl(searchParams), [searchParams]);
  const [filters, setFilters] = useState<ExtendedSearchFilters>(() => ({
    ...defaultFilters,
    ...mapParsedFilters(parsed.filters),
  }));
  const [loading, setLoading] = useState(true);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showMobileMap, setShowMobileMap] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedResultId, setSelectedResultId] = useState<string | null>(null);

  useEffect(() => {
    if (parsed.filters) {
      setFilters((prev) => ({
        ...prev,
        ...mapParsedFilters(parsed.filters),
      }));
    }
  }, [parsed.filters]);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [filters, showFavoritesOnly]);

  const hotelsWithFavoriteFlag = useMemo(
    () =>
      mockHotels.map((hotel) => ({
        ...hotel,
        favorite: isFavorite(hotel.id),
      })),
    [favorites, isFavorite]
  );

  const filteredResults = useMemo(() => {
    let results: HotelCard[] = filterHotels(hotelsWithFavoriteFlag, filters);
    if (showFavoritesOnly) {
      results = results.filter((hotel) => isFavorite(hotel.id));
    }
    return sortResults(results, filters.sortBy);
  }, [filters, hotelsWithFavoriteFlag, showFavoritesOnly, isFavorite]);

  const totalResults = filteredResults.length;
  const startIndex = (currentPage - 1) * RESULTS_PER_PAGE;
  const endIndex = startIndex + RESULTS_PER_PAGE;
  const paginatedResults = filteredResults.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, showFavoritesOnly]);

  const handleFilterChange = (newFilters: Partial<ExtendedSearchFilters>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    setCurrentPage(1);
    setSelectedResultId(null);

    const newUrl = buildSearchUrl(
      SEARCH_TYPE,
      convertFiltersToQuery(updatedFilters),
      parsed.query
    );
    router.push(newUrl, { scroll: false });
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
    setShowFavoritesOnly(false);
    setCurrentPage(1);
    setSelectedResultId(null);

    const newUrl = buildSearchUrl(
      SEARCH_TYPE,
      convertFiltersToQuery(defaultFilters),
      parsed.query
    );
    router.push(newUrl, { scroll: false });
  };

  const handleResultSelect = (resultId: string) => {
    setSelectedResultId(resultId);
    if (isMobile) {
      const element = document.getElementById(`result-${resultId}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-40 bg-search-form/95 backdrop-blur-xl"
      >
        <div className="container mx-auto px-3 py-2 md:py-0">
          <div className="flex items-center justify-between">
            {isMobile && (
              <div className="flex w-full flex-col gap-3">
                <Breadcrumb>
                  <BreadcrumbList className="flex-wrap gap-1 text-xs">
                    <BreadcrumbItem>
                      <BreadcrumbLink
                        href="/"
                        className="hover:text-primary transition-colors"
                      >
                        {t("nav.home")}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink
                        href="/search"
                        className="hover:text-primary transition-colors"
                      >
                        {t("common.search")}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage className="capitalize font-medium">
                        {t("search.hotels")}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>

                <div className="flex items-center gap-2">
                  <Sheet open={showFilters} onOpenChange={setShowFilters}>
                    <SheetTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 bg-search-form border-search-form hover:bg-search-form-hover hover:border-search-form-hover text-foreground hover:text-foreground transition-all duration-200 gap-2"
                      >
                        <SlidersHorizontal className="h-4 w-4" />
                        <span className="text-xs font-medium">
                          {t("search.filters") ?? "Filters"}
                        </span>
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-full sm:max-w-sm">
                      <SheetHeader>
                        <SheetTitle className="flex items-center gap-2 text-sm font-semibold">
                          <Sparkles className="h-4 w-4 text-primary" />
                          {t("search.filters") ?? "Filters"}
                        </SheetTitle>
                      </SheetHeader>
                      <div className="mt-6 h-full overflow-y-auto pb-6">
                        <SearchFiltersSidebar
                          filters={filters}
                          onFilterChange={handleFilterChange}
                          type={SEARCH_TYPE}
                          showFavoritesOnly={showFavoritesOnly}
                          onFavoritesToggle={setShowFavoritesOnly}
                          onClearFilters={clearFilters}
                        />
                      </div>
                    </SheetContent>
                  </Sheet>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowMobileMap(!showMobileMap)}
                    className="flex-1 bg-search-form border-search-form hover:bg-search-form-hover hover:border-search-form-hover text-foreground hover:text-foreground transition-all duration-200 gap-2"
                  >
                    {showMobileMap ? (
                      <>
                        <X className="h-4 w-4" />
                        <span className="text-xs font-medium">
                          {t("search.hideMap") ?? "Hide map"}
                        </span>
                      </>
                    ) : (
                      <>
                        <Map className="h-4 w-4" />
                        <span className="text-xs font-medium">
                          {t("search.showMap") ?? "Show map"}
                        </span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isMobile && showMobileMap && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background mt-6"
          >
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between p-3 border-b">
                <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <Map className="h-4 w-4 text-primary" />
                  {t("search.hotels")}
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowMobileMap(false)}
                  className="bg-search-form border-search-form hover:bg-search-form-hover hover:border-search-form-hover text-foreground hover:text-foreground transition-all duration-200"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex-1">
                <RealMap
                  hotels={paginatedResults}
                  selectedHotel={
                    paginatedResults.find((r) => r.id === selectedResultId) ||
                    null
                  }
                  onHotelSelect={(hotel) => handleResultSelect(hotel.id)}
                  isMobile={true}
                  onClose={() => setShowMobileMap(false)}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1">
        <div className="container mx-auto px-3 md:px-0">
          <div className="flex flex-col lg:flex-row gap-4">
            {!isMobile && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:w-[17%] space-y-3 ml-4 my-4"
              >
                <div className="bg-search-form rounded-xl border border-search-form p-3">
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink
                          href="/"
                          className="hover:text-primary transition-colors"
                        >
                          {t("nav.home")}
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink
                          href="/search"
                          className="hover:text-primary transition-colors"
                        >
                          {t("common.search")}
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage className="capitalize font-medium">
                          {t("search.hotels")}
                        </BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                </div>

                <div className="bg-search-form rounded-xl p-1">
                  <SearchSummary type={SEARCH_TYPE} />
                </div>

                <div className="bg-search-form rounded-xl border border-search-form p-2">
                  <SearchFiltersSidebar
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    type={SEARCH_TYPE}
                    showFavoritesOnly={showFavoritesOnly}
                    onFavoritesToggle={setShowFavoritesOnly}
                    onClearFilters={clearFilters}
                  />
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`${isMobile ? "w-full" : "lg:w-[50%]"}`}
            >
              <Tabs value={SEARCH_TYPE} className="space-y-3 md:space-y-4">
                <TabsContent value="hotels" className="space-y-4  my-4">
                  {!isMobile && (
                    <div className="md:hidden">
                      <Breadcrumb>
                        <BreadcrumbList>
                          <BreadcrumbItem>
                            <BreadcrumbLink
                              href="/"
                              className="hover:text-primary transition-colors"
                            >
                              {t("nav.home")}
                            </BreadcrumbLink>
                          </BreadcrumbItem>
                          <BreadcrumbSeparator />
                          <BreadcrumbItem>
                            <BreadcrumbLink
                              href="/search"
                              className="hover:text-primary transition-colors"
                            >
                              {t("common.search")}
                            </BreadcrumbLink>
                          </BreadcrumbItem>
                          <BreadcrumbSeparator />
                          <BreadcrumbItem>
                            <BreadcrumbPage className="capitalize font-medium">
                              {t("search.hotels")}
                            </BreadcrumbPage>
                          </BreadcrumbItem>
                        </BreadcrumbList>
                      </Breadcrumb>
                    </div>
                  )}

                  <ResultsHeader
                    total={totalResults}
                    sortBy={filters.sortBy}
                    onSortChange={(sortBy) =>
                      handleFilterChange({ sortBy } as Partial<SearchFilters>)
                    }
                  />

                  {/* Featured Ad */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="mb-4"
                  >
                    <div className="relative group cursor-pointer overflow-hidden rounded-xl transition-all duration-300 hover:shadow-md">
                      <div className="aspect-16/6 w-full relative overflow-hidden">
                        <img
                          src="/Home-Search.jpg"
                          alt="Discover exclusive holiday destinations"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  </motion.div>

                  <AnimatePresence mode="wait">
                    {loading ? (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-3"
                      >
                        {Array.from({ length: RESULTS_PER_PAGE }).map(
                          (_, i) => (
                            <ResultSkeleton key={i} variant="hotel" />
                          )
                        )}
                      </motion.div>
                    ) : paginatedResults.length > 0 ? (
                      <motion.div
                        key="results"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="space-y-3"
                      >
                        {paginatedResults.map((result, index) => (
                          <motion.div
                            key={result.id}
                            id={`result-${result.id}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                          >
                            <HotelResultCard
                              hotel={result}
                              onViewDetails={(hotel) =>
                                router.push(`/hotel/${hotel.id}`)
                              }
                            />
                          </motion.div>
                        ))}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="text-center py-16"
                      >
                        <div className="max-w-md mx-auto space-y-4">
                          <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                            <Sparkles className="h-8 w-8 text-muted-foreground" />
                          </div>
                          <h3 className="text-lg font-semibold">
                            {t("search.noResultsFound")}
                          </h3>
                          <p className="text-muted-foreground">
                            {t("search.tryAdjusting")}
                          </p>
                          <Button onClick={clearFilters} variant="outline">
                            {t("search.clearAllFilters")}
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {!loading && totalResults > RESULTS_PER_PAGE && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      className="flex flex-col items-center space-y-2 pt-3"
                    >
                      <div className="text-sm text-muted-foreground">
                        {t("search.showing")} {startIndex + 1}-
                        {Math.min(endIndex, totalResults)} {t("search.of")}{" "}
                        {totalResults} {t("search.results")}
                      </div>
                      <Pagination
                        currentPage={currentPage}
                        totalPages={Math.ceil(totalResults / RESULTS_PER_PAGE)}
                        onPageChange={(page) => {
                          setCurrentPage(page);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      />
                    </motion.div>
                  )}
                </TabsContent>
              </Tabs>
            </motion.div>

            {!isMobile && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="lg:w-[32%]"
              >
                <div className="sticky top-0 h-screen">
                  <div className="h-full w-full">
                    <div className="h-full w-full">
                      <RealMap
                        hotels={paginatedResults}
                        selectedHotel={
                          paginatedResults.find(
                            (r) => r.id === selectedResultId
                          ) || null
                        }
                        onHotelSelect={(hotel) => handleResultSelect(hotel.id)}
                        isMobile={false}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

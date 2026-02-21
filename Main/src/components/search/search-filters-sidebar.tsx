"use client";

import { useMemo, useState } from "react";
import { Heart, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useApp } from "@/contexts/app-context";
import { mockHotels } from "@/lib/hotel-data";
import type { SearchFilters } from "@/lib/types";

type ExtendedFilters = SearchFilters & {
  hotelName?: string;
  ratingByReviews?: string;
};

interface SearchFiltersSidebarProps {
  type?: "hotels";
  filters: ExtendedFilters;
  onFilterChange: (filters: Partial<ExtendedFilters>) => void;
  showFavoritesOnly: boolean;
  onFavoritesToggle: (show: boolean) => void;
  onClearFilters?: () => void;
}

const starOptions = [5, 4, 3, 2, 1];
const ratingOptions = ["9+", "8+", "7+", "6+", "5+"];

export function SearchFiltersSidebar({
  filters,
  onFilterChange,
  showFavoritesOnly,
  onFavoritesToggle,
  onClearFilters,
}: SearchFiltersSidebarProps) {
  const { t } = useApp();

  const derivedStats = useMemo(() => {
    const propertyTypes = new Map<string, number>();
    const districts = new Map<string, number>();
    const amenities = new Map<string, number>();
    const starCounts = new Map<number, number>();
    const ratingCounts: Record<string, number> = {};

    mockHotels.forEach((hotel) => {
      if (hotel.propertyType) {
        propertyTypes.set(
          hotel.propertyType,
          (propertyTypes.get(hotel.propertyType) || 0) + 1
        );
      }
      if (hotel.district) {
        districts.set(hotel.district, (districts.get(hotel.district) || 0) + 1);
      }
      hotel.amenities.hotel.forEach((amenity) =>
        amenities.set(amenity, (amenities.get(amenity) || 0) + 1)
      );

      starCounts.set(hotel.stars, (starCounts.get(hotel.stars) || 0) + 1);

      ratingOptions.forEach((option) => {
        const minRating = Number(option.replace("+", ""));
        if (hotel.rating >= minRating) {
          ratingCounts[option] = (ratingCounts[option] || 0) + 1;
        }
      });
    });

    const toEntries = <T,>(map: Map<T, number>) =>
      Array.from(map.entries()).sort((a, b) =>
        String(a[0]).localeCompare(String(b[0]))
      );

    return {
      propertyTypes: toEntries(propertyTypes),
      districts: toEntries(districts),
      amenities: Array.from(amenities.entries()).sort((a, b) => b[1] - a[1]),
      starCounts: Object.fromEntries(starCounts),
      ratingCounts,
    };
  }, []);

  const [showPropertyLimit, setShowPropertyLimit] = useState(6);
  const [showDistrictLimit, setShowDistrictLimit] = useState(6);
  const [showAmenityLimit, setShowAmenityLimit] = useState(6);

  const handleCheckbox = (
    key: keyof ExtendedFilters,
    value: string | number,
    checked: boolean
  ) => {
    const currentValue = filters[key];
    const arrayValue = Array.isArray(currentValue)
      ? (currentValue as Array<string | number>)
      : [];
    const next = checked
      ? [...arrayValue, value]
      : arrayValue.filter((item) => item !== value);
    onFilterChange({ [key]: next } as Partial<ExtendedFilters>);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Button
          variant={showFavoritesOnly ? "default" : "outline"}
          size="sm"
          onClick={() => onFavoritesToggle(!showFavoritesOnly)}
          className="gap-2 w-[50%] justify-start"
        >
          <Heart
            className={`h-4 w-4 transition ${
              showFavoritesOnly ? "fill-current" : ""
            }`}
          />
          {showFavoritesOnly
            ? t("search.showAll") ?? "Show All"
            : t("search.favorites") ?? "Favorites"}
        </Button>
        {onClearFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="w-[50%] justify-end"
          >
            {t("search.clearAllFilters") ?? "Clear filters"}
          </Button>
        )}
      </div>

      <div className="space-y-1 rounded-xl p-3">
        <Input
          placeholder={t("search.hotelNamePlaceholder") ?? "Search by name"}
          value={filters.hotelName ?? ""}
          onChange={(event) =>
            onFilterChange({ hotelName: event.target.value })
          }
          className="h-9"
        />
      </div>

      <div className="space-y-3 rounded-xl p-3">
        <div className="flex items-center justify-between">
          <Label className="text-xs uppercase text-muted-foreground">
            {t("search.pricePerNight") ?? "Price per night"}
          </Label>
          <span className="text-xs text-muted-foreground">
            {filters.priceRange?.min ?? 0} - {filters.priceRange?.max ?? 1000}
          </span>
        </div>
        <Slider
          value={[
            filters.priceRange?.min ?? 0,
            filters.priceRange?.max ?? 1000,
          ]}
          min={0}
          max={1200}
          step={10}
          onValueChange={(value) =>
            onFilterChange({
              priceRange: { min: value[0], max: value[1] },
            })
          }
        />
      </div>

      <div className="space-y-2 rounded-xl p-3">
        <Label className="text-xs uppercase text-muted-foreground">
          {t("search.ratingByReviews") ?? "Rating by reviews"}
        </Label>
        <div className="space-y-2">
          {ratingOptions.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center justify-between rounded-lg border border-transparent px-2 py-1.5 text-sm transition hover:border-primary/40 hover:bg-muted/40"
            >
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={filters.ratingByReviews === option}
                  onCheckedChange={(checked) =>
                    onFilterChange({
                      ratingByReviews: checked ? option : "any",
                    })
                  }
                />
                <span>{option}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                ({derivedStats.ratingCounts?.[option] ?? 0})
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2 rounded-xl p-3">
        <Label className="text-xs uppercase text-muted-foreground">
          {t("search.starRating") ?? "Star rating"}
        </Label>
        <div className="space-y-2">
          {starOptions.map((star, count) => (
            <label
              key={star}
              className="flex cursor-pointer items-center justify-between rounded-lg border border-transparent px-2 py-1.5 text-sm transition hover:border-primary/40 hover:bg-muted/40"
            >
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={filters.starRating?.includes(star)}
                  onCheckedChange={(checked) =>
                    handleCheckbox("starRating", star, checked === true)
                  }
                />
                <div className="flex items-center gap-1 text-sm">
                  {Array.from({ length: star }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-3 w-3 fill-amber-500 text-amber-500"
                    />
                  ))}
                </div>
              </div>
              <span className="text-xs text-muted-foreground">
                ({derivedStats.starCounts?.[star] ?? 0})
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-3 rounded-xl p-3">
        <div className="flex items-center justify-between">
          <Label className="text-xs uppercase text-muted-foreground">
            {t("search.distanceFromCenter") ?? "Distance from center"}
          </Label>
          <span className="text-xs text-muted-foreground">
            {filters.distanceFromCenter?.min ?? 0} -{" "}
            {filters.distanceFromCenter?.max ?? 50} km
          </span>
        </div>
        <Slider
          value={[
            filters.distanceFromCenter?.min ?? 0,
            filters.distanceFromCenter?.max ?? 50,
          ]}
          min={0}
          max={50}
          step={1}
          onValueChange={(value) =>
            onFilterChange({
              distanceFromCenter: { min: value[0], max: value[1] },
            })
          }
        />
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {t("search.cityCenter") ?? "City center"}
          </span>
          <Switch
            checked={filters.nearMetro ?? false}
            onCheckedChange={(checked) =>
              onFilterChange({ nearMetro: checked })
            }
          />
        </div>
      </div>

      <div className="space-y-4 rounded-xl p-3">
        <div>
          <Label className="text-xs uppercase text-muted-foreground">
            {t("search.propertyType") ?? "Property type"}
          </Label>
          <div className="mt-2 space-y-2">
            {derivedStats.propertyTypes
              .slice(0, showPropertyLimit)
              .map(([type, count]) => (
                <label
                  key={type}
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-transparent px-2 py-1.5 text-sm transition hover:border-primary/40 hover:bg-muted/40"
                >
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={filters.propertyType?.includes(type)}
                      onCheckedChange={(checked) =>
                        handleCheckbox("propertyType", type, checked === true)
                      }
                    />
                    <span>{type}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ({count})
                  </span>
                </label>
              ))}
          </div>
          {derivedStats.propertyTypes.length > 6 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                setShowPropertyLimit((limit: number) =>
                  limit === 6 ? derivedStats.propertyTypes.length : 6
                )
              }
              className="w-full text-xs text-muted-foreground"
            >
              {showPropertyLimit === 6
                ? t("search.showMore") ?? "Show more"
                : t("search.showLess") ?? "Show less"}
            </Button>
          )}
        </div>

        <Separator />

        <div>
          <Label className="text-xs uppercase text-muted-foreground">
            {t("search.districts") ?? "Popular districts"}
          </Label>
          <div className="mt-2 space-y-2">
            {derivedStats.districts
              .slice(0, showDistrictLimit)
              .map(([district, count]) => (
                <label
                  key={district}
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-transparent px-2 py-1.5 text-sm transition hover:border-primary/40 hover:bg-muted/40"
                >
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={filters.districts?.includes(district)}
                      onCheckedChange={(checked) =>
                        handleCheckbox("districts", district, checked === true)
                      }
                    />
                    <span>{district}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ({count})
                  </span>
                </label>
              ))}
          </div>
          {derivedStats.districts.length > 6 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                setShowDistrictLimit((limit: number) =>
                  limit === 6 ? derivedStats.districts.length : 6
                )
              }
              className="w-full text-xs text-muted-foreground"
            >
              {showDistrictLimit === 6
                ? t("search.showMore") ?? "Show more"
                : t("search.showLess") ?? "Show less"}
            </Button>
          )}
        </div>

        <Separator />

        <div>
          <Label className="text-xs uppercase text-muted-foreground">
            {t("search.amenities") ?? "Top amenities"}
          </Label>
          <div className="mt-2 space-y-2">
            {derivedStats.amenities
              .slice(0, showAmenityLimit)
              .map(([amenity, count]) => (
                <label
                  key={amenity}
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-transparent px-2 py-1.5 text-sm transition hover:border-primary/40 hover:bg-muted/40"
                >
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={filters.facilities?.hotel?.includes(amenity)}
                      onCheckedChange={(checked) =>
                        onFilterChange({
                          facilities: {
                            hotel: checked
                              ? [...(filters.facilities?.hotel ?? []), amenity]
                              : (filters.facilities?.hotel ?? []).filter(
                                  (item) => item !== amenity
                                ),
                            room: filters.facilities?.room ?? [],
                          },
                        })
                      }
                    />
                    <span>{amenity}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ({count})
                  </span>
                </label>
              ))}
          </div>
          {derivedStats.amenities.length > 6 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                setShowAmenityLimit((limit: number) =>
                  limit === 6 ? derivedStats.amenities.length : 6
                )
              }
              className="w-full text-xs text-muted-foreground"
            >
              {showAmenityLimit === 6
                ? t("search.showMore") ?? "Show more"
                : t("search.showLess") ?? "Show less"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

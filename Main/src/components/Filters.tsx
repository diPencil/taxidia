"use client";

import { useState } from "react";
import { SearchFiltersData } from "@/lib/validation/search";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import {
  DollarSign,
  Star,
  Utensils,
  Shield,
  Building,
  Wifi,
  Heart,
  LocateFixed,
} from "lucide-react";
import { Input } from "@/components/ui/input";

interface FiltersProps {
  onFilterChange: (filters: SearchFiltersData) => void;
  facets?: any;
  [key: string]: any;
}

export function Filters({ onFilterChange, facets }: FiltersProps) {
  const [filters, setFilters] = useState<SearchFiltersData>({
    priceRange: [0, 1000],
    stars: [],
    meals: [],
    cancellation: false,
    propertyType: [],
    facilities: [],
    districts: [],
    paymentOptions: [],
  });

  const handleFilterChange = (key: keyof SearchFiltersData, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceRangeChange = (value: number[]) => {
    handleFilterChange("priceRange", value);
  };

  const handleStarToggle = (star: number) => {
    const newStars = filters.stars?.includes(star)
      ? filters.stars.filter((s) => s !== star)
      : [...(filters.stars || []), star];
    handleFilterChange("stars", newStars);
  };

  const handleMealToggle = (meal: string) => {
    const newMeals = filters.meals?.includes(meal)
      ? filters.meals.filter((m) => m !== meal)
      : [...(filters.meals || []), meal];
    handleFilterChange("meals", newMeals);
  };

  const handleFacilityToggle = (facility: string) => {
    const newFacilities = filters.facilities?.includes(facility)
      ? filters.facilities.filter((f) => f !== facility)
      : [...(filters.facilities || []), facility];
    handleFilterChange("facilities", newFacilities);
  };

  const clearFilters = () => {
    const clearedFilters: SearchFiltersData = {
      priceRange: [0, 1000],
      stars: [],
      meals: [],
      cancellation: false,
      propertyType: [],
      facilities: [],
      districts: [],
      paymentOptions: [],
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  return (
    <div className="space-y-4">
      {/* Favorites */}
      <Card className="border-none">
        <CardHeader>
          <CardTitle className="text-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Favorites
            </div>
            <Checkbox
              id="favorites-only"
              onCheckedChange={(checked) =>
                handleFilterChange("favoritesOnly" as any, !!checked)
              }
            />
          </CardTitle>
        </CardHeader>
      </Card>

      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        <Button variant="outline" size="sm" onClick={clearFilters}>
          Clear All
        </Button>
      </div>

      {/* Price Range */}
      <Card className="border-none gap-2">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Price Range
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Slider
              value={filters.priceRange || [0, 1000]}
              onValueChange={handlePriceRangeChange}
              max={1000}
              min={0}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-600">
              <span>${filters.priceRange?.[0] || 0}</span>
              <span>${filters.priceRange?.[1] || 1000}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Star Rating */}
      <Card className="border-none gap-2">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Star className="w-4 h-4" />
            Star Rating
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((star) => (
              <div key={star} className="flex items-center space-x-2">
                <Checkbox
                  id={`star-${star}`}
                  checked={filters.stars?.includes(star) || false}
                  onCheckedChange={() => handleStarToggle(star)}
                />
                <label
                  htmlFor={`star-${star}`}
                  className="text-sm cursor-pointer"
                >
                  {star} stars and up
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Meal Plans */}
      <Card className="border-none gap-2">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Utensils className="w-4 h-4" />
            Meal Plans
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {["BB", "HB", "FB", "AI"].map((meal) => (
              <div key={meal} className="flex items-center space-x-2">
                <Checkbox
                  id={`meal-${meal}`}
                  checked={filters.meals?.includes(meal) || false}
                  onCheckedChange={() => handleMealToggle(meal)}
                />
                <label
                  htmlFor={`meal-${meal}`}
                  className="text-sm cursor-pointer"
                >
                  {meal === "BB"
                    ? "Bed & Breakfast"
                    : meal === "HB"
                    ? "Half Board"
                    : meal === "FB"
                    ? "Full Board"
                    : "All Inclusive"}
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Free Cancellation */}
      <Card className="border-none gap-2">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Cancellation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="cancellation"
              checked={filters.cancellation || false}
              onCheckedChange={(checked) =>
                handleFilterChange("cancellation", checked)
              }
            />
            <label htmlFor="cancellation" className="text-sm cursor-pointer">
              Free Cancellation
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Facilities */}
      <Card className="border-none gap-2">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Wifi className="w-4 h-4" />
            Facilities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              "WiFi",
              "Parking",
              "Pool",
              "Gym",
              "Restaurant",
              "Spa",
              "Air Conditioning",
              "Room Service",
              "Business Center",
            ].map((facility) => (
              <div key={facility} className="flex items-center space-x-2">
                <Checkbox
                  id={`facility-${facility}`}
                  checked={filters.facilities?.includes(facility) || false}
                  onCheckedChange={() => handleFacilityToggle(facility)}
                />
                <label
                  htmlFor={`facility-${facility}`}
                  className="text-sm cursor-pointer"
                >
                  {facility}
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Property Type */}
      <Card className="border-none gap-2">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Building className="w-4 h-4" />
            Property Type
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              "Hotel",
              "Resort",
              "Boutique Hotel",
              "Business Hotel",
              "Luxury Hotel",
              "Budget Hotel",
              "Apartment",
              "Villa",
            ].map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={`type-${type}`}
                  checked={filters.propertyType?.includes(type) || false}
                  onCheckedChange={(checked) => {
                    const newTypes = checked
                      ? [...(filters.propertyType || []), type]
                      : (filters.propertyType || []).filter((t) => t !== type);
                    handleFilterChange("propertyType", newTypes);
                  }}
                />
                <label
                  htmlFor={`type-${type}`}
                  className="text-sm cursor-pointer"
                >
                  {type}
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Distance from center */}
      <Card className="border-none gap-2">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <LocateFixed className="w-4 h-4" />
            Distance from city center
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Slider
              value={(filters as any).distanceRange || [0, 30]}
              onValueChange={(v) =>
                handleFilterChange("distanceRange" as any, v)
              }
              max={30}
              min={0}
              step={0.5}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-600">
              <span>{(filters as any).distanceRange?.[0] ?? 0} km</span>
              <span>{(filters as any).distanceRange?.[1] ?? 30} km</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Near metro */}
      <Card className="border-none gap-2">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <LocateFixed className="w-4 h-4" />
            Near metro
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="near-metro"
              onCheckedChange={(checked) =>
                handleFilterChange("nearMetro" as any, !!checked)
              }
            />
            <label htmlFor="near-metro" className="text-sm cursor-pointer">
              Within walking distance
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Hotel name */}
      <Card className="border-none gap-2">
        <CardHeader>
          <CardTitle className="text-sm">Hotel name</CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            placeholder="Type hotel name"
            onChange={(e) =>
              handleFilterChange("hotelName" as any, e.target.value)
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}

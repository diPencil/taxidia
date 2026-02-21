"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { searchSchema, SearchData } from "@/lib/validation/search";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { DateInput } from "@/components/ui/date-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Star, Plus, Minus, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const mealPlans = [
  { value: "RO", label: "RO", name: "Room Only" },
  { value: "BB", label: "BB", name: "Bed & Breakfast" },
  { value: "HB", label: "HB", name: "Half Board" },
  { value: "FB", label: "FB", name: "Full Board" },
  { value: "AI", label: "AI", name: "All Inclusive" },
];

const countries = [
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "GB", name: "United Kingdom" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "IT", name: "Italy" },
  { code: "ES", name: "Spain" },
  { code: "AU", name: "Australia" },
  { code: "JP", name: "Japan" },
  { code: "CN", name: "China" },
  { code: "IN", name: "India" },
  { code: "BR", name: "Brazil" },
  { code: "MX", name: "Mexico" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "EG", name: "Egypt" },
  { code: "ZA", name: "South Africa" },
  { code: "RU", name: "Russia" },
  { code: "TR", name: "Turkey" },
  { code: "TH", name: "Thailand" },
  { code: "SG", name: "Singapore" },
  { code: "MY", name: "Malaysia" },
  { code: "ID", name: "Indonesia" },
  { code: "PH", name: "Philippines" },
  { code: "VN", name: "Vietnam" },
  { code: "KR", name: "South Korea" },
  { code: "NZ", name: "New Zealand" },
  { code: "CH", name: "Switzerland" },
  { code: "AT", name: "Austria" },
  { code: "NL", name: "Netherlands" },
  { code: "BE", name: "Belgium" },
  { code: "SE", name: "Sweden" },
  { code: "NO", name: "Norway" },
  { code: "DK", name: "Denmark" },
  { code: "FI", name: "Finland" },
  { code: "IE", name: "Ireland" },
  { code: "PT", name: "Portugal" },
  { code: "GR", name: "Greece" },
  { code: "PL", name: "Poland" },
  { code: "CZ", name: "Czech Republic" },
  { code: "HU", name: "Hungary" },
  { code: "RO", name: "Romania" },
  { code: "BG", name: "Bulgaria" },
  { code: "HR", name: "Croatia" },
  { code: "SI", name: "Slovenia" },
  { code: "SK", name: "Slovakia" },
  { code: "LT", name: "Lithuania" },
  { code: "LV", name: "Latvia" },
  { code: "EE", name: "Estonia" },
  { code: "LU", name: "Luxembourg" },
  { code: "MT", name: "Malta" },
  { code: "CY", name: "Cyprus" },
];

export function SearchForm() {
  const router = useRouter();
  const [selectedStars, setSelectedStars] = useState<number[]>([]);
  const [selectedMeals, setSelectedMeals] = useState<string[]>([]);
  const [freeCancellation, setFreeCancellation] = useState(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [selectedCountry, setSelectedCountry] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchData>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      destination: "Paris, France",
      checkIn: new Date().toISOString().split('T')[0],
      checkOut: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString().split('T')[0],
      rooms: 1,
      adults: 2,
      children: 0,
    },
  });

  const onSubmit = (data: SearchData) => {
    const searchParams = new URLSearchParams({
      destination: data.destination,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      rooms: rooms.toString(),
      adults: adults.toString(),
      children: children.toString(),
      citizenship: selectedCountry,
      stars: JSON.stringify(selectedStars),
      meals: JSON.stringify(selectedMeals),
      freeCancellation: freeCancellation.toString(),
    });

    router.push(`/search?${searchParams.toString()}`);
  };

  const toggleStar = (star: number) => {
    setSelectedStars((prev) =>
      prev.includes(star) ? prev.filter((s) => s !== star) : [...prev, star]
    );
  };

  const toggleMeal = (meal: string) => {
    setSelectedMeals((prev) =>
      prev.includes(meal) ? prev.filter((m) => m !== meal) : [...prev, meal]
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      {/* First Row - Required Fields */}
      <div className="space-y-4 md:space-y-0 md:grid md:grid-cols-13 md:gap-4">
        {/* Destination - Full width on mobile, 30% on desktop */}
        <div className="md:col-span-4">
          <div className="relative">
            <label
              className="absolute left-3 top-1 text-sm pointer-events-none z-10"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              Destination
            </label>
            <Input
              placeholder="Enter destination, city, or hotel"
              {...register("destination")}
              className={cn(
                "h-12 pt-6",
                errors.destination ? "border-red-500" : ""
              )}
            />
          </div>
          {errors.destination && (
            <p
              className="text-sm text-red-500 mt-1"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              {errors.destination.message}
            </p>
          )}
        </div>

        {/* Check-in and Check-out - Side by side on mobile */}
        <div className="grid grid-cols-2 gap-4 md:col-span-4 md:grid-cols-2">
          {/* Check-in */}
          <div>
            <DateInput
              label="Check-in"
              {...register("checkIn")}
              error={!!errors.checkIn}
            />
            {errors.checkIn && (
              <p
                className="text-sm text-red-500 mt-1"
                style={{
                  fontFamily: "var(--e-global-typography-text-font-family)",
                  fontWeight: "var(--e-global-typography-text-font-weight)",
                }}
              >
                {errors.checkIn.message}
              </p>
            )}
          </div>
          {/* Check-out */}
          <div>
            <DateInput
              label="Check-out"
              {...register("checkOut")}
              error={!!errors.checkOut}
            />
            {errors.checkOut && (
              <p
                className="text-sm text-red-500 mt-1"
                style={{
                  fontFamily: "var(--e-global-typography-text-font-family)",
                  fontWeight: "var(--e-global-typography-text-font-weight)",
                }}
              >
                {errors.checkOut.message}
              </p>
            )}
          </div>
        </div>

        {/* Guests & Rooms - Full width on mobile, 25% on desktop */}
        <div className="md:col-span-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="h-12 w-full justify-start text-left font-normal file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground bg-background border-input dark:border-background min-w-0 rounded-md border px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm relative"
              >
                <label
                  className="absolute left-3 top-1 text-sm pointer-events-none z-10"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Guests & Rooms
                </label>
                <span
                  className="truncate absolute bottom-0"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  {adults} Adult{adults !== 1 ? "s" : ""}, {children} Child
                  {children !== 1 ? "ren" : ""}, {rooms} Room
                  {rooms !== 1 ? "s" : ""}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80" align="start">
              <div className="space-y-4">
                {/* Adults */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <p
                      className="font-medium"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-accent-font-family)",
                        fontWeight:
                          "var(--e-global-typography-accent-font-weight)",
                      }}
                    >
                      Adults
                    </p>
                    <p
                      className="text-sm text-muted-foreground"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-text-font-family)",
                        fontWeight:
                          "var(--e-global-typography-text-font-weight)",
                      }}
                    >
                      13 or above
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="h-8 w-8 p-0"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center">{adults}</span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setAdults(Math.min(20, adults + 1))}
                      className="h-8 w-8 p-0"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Children */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 items-center">
                    <p
                      className="font-medium"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-accent-font-family)",
                        fontWeight:
                          "var(--e-global-typography-accent-font-weight)",
                      }}
                    >
                      Children
                    </p>
                    <p
                      className="text-sm text-muted-foreground"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-text-font-family)",
                        fontWeight:
                          "var(--e-global-typography-text-font-weight)",
                      }}
                    >
                      0-12
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      className="h-8 w-8 p-0"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center">{children}</span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setChildren(Math.min(10, children + 1))}
                      className="h-8 w-8 p-0"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Rooms */}
                <div className="flex items-center justify-between">
                  <div>
                    <p
                      className="font-medium"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-accent-font-family)",
                        fontWeight:
                          "var(--e-global-typography-accent-font-weight)",
                      }}
                    >
                      Rooms
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setRooms(Math.max(1, rooms - 1))}
                      className="h-8 w-8 p-0"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center">{rooms}</span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setRooms(Math.min(10, rooms + 1))}
                      className="h-8 w-8 p-0"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Search Button - Full width on mobile, 20% on desktop */}
        <div className="md:col-span-2">
          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold"
            style={{
              fontFamily: "var(--e-global-typography-primary-font-family)",
              fontWeight: "var(--e-global-typography-primary-font-weight)",
            }}
          >
            Search
          </Button>
        </div>
      </div>

      {/* Second Row - Optional Section */}
      <div className="border-t pt-3">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-sm font-medium"
            style={{
              fontFamily: "var(--e-global-typography-accent-font-family)",
              fontWeight: "var(--e-global-typography-accent-font-weight)",
            }}
          >
            Optional Filters
          </span>
        </div>

        {/* Third Row - Filter Groups */}
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-3 md:gap-6 items-center">
          {/* Citizenship - Full width */}
          <div className="col-span-2">
            <div className="relative">
              <label
                className="absolute left-3 top-1 text-sm pointer-events-none z-10"
                style={{
                  fontFamily: "var(--e-global-typography-text-font-family)",
                  fontWeight: "var(--e-global-typography-text-font-weight)",
                }}
              >
                Citizenship
              </label>
              <Select
                value={selectedCountry}
                onValueChange={setSelectedCountry}
              >
                <SelectTrigger className="h-12 pt-6 min-w-[60%] max-w-full">
                  <SelectValue placeholder="Select your country"/>
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.code} value={country.code}>
                      {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          {/* Stars Filter */}
          <div className="col-span-4 justify-center">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              <Button
                type="button"
                variant={selectedStars.includes(0) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleStar(0)}
                className="h-10 shrink-0"
              >
                No Stars
              </Button>
              {[2, 3, 4, 5].map((star) => (
                <Button
                  key={star}
                  type="button"
                  variant={selectedStars.includes(star) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleStar(star)}
                  className="h-10 flex items-center gap-1 shrink-0"
                >
                  {star}
                  <Star className="h-3 w-3 fill-current" />
                </Button>
              ))}
            </div>
          </div>

          {/* Meal Plans Filter */}
          <div className="col-span-3">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {mealPlans.map((meal) => (
                <Button
                  key={meal.value}
                  type="button"
                  variant={
                    selectedMeals.includes(meal.value) ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => toggleMeal(meal.value)}
                  className="h-10 shrink-0"
                  title={meal.name}
                >
                  {meal.label}
                </Button>
              ))}
            </div>
          </div>
          {/* Free Cancellation */}
          <div className="flex items-center space-x-2 col-span-2 mt-1 md:mt-0">
            <Checkbox
              id="freeCancellation"
              checked={freeCancellation}
              onCheckedChange={(checked) =>
                setFreeCancellation(checked as boolean)
              }
            />
            <label
              htmlFor="freeCancellation"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              Free Cancellation
            </label>
          </div>
        </div>
      </div>
    </form>
  );
}

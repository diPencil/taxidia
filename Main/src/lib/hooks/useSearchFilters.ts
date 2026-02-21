import { useState, useMemo, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { HotelCard } from "../types";
import type { SortOption } from "@/components/search/filters/sort-dropdown";
import type { FilterOption, RatingOption } from "@/components/search/filters/checkbox-filter";

export interface SearchFilters {
  // Sort and favorites
  sortBy: SortOption;
  favoritesOnly: boolean;
  
  // Price
  priceRange: [number, number];
  
  // Property characteristics
  propertyTypes: string[];
  starRatings: number[];
  distanceRange: [number, number];
  nearMetro: boolean;
  
  // Amenities
  hotelAmenities: string[];
  roomAmenities: string[];
  accommodationFeatures: string[];
  
  // Meals and payments
  meals: string[];
  payments: string[];
  
  // Room details
  numberOfRooms: string[];
  bedTypes: string[];
  
  // Location
  districts: string[];
  placesOfInterest: string[];
  subwayStations: string[];
  hotelChains: string[];
  
  // Rating by reviews
  reviewRating: string; // "any", "5+", "6+", "7+", "8+", "9+"
  
  // Search
  hotelName: string;
}

export function useSearchFilters(hotels: HotelCard[]) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Initialize filters from URL or defaults
  const [filters, setFilters] = useState<SearchFilters>(() => ({
    sortBy: (searchParams.get("sort") as SortOption) || "popular",
    favoritesOnly: searchParams.get("favorites") === "true",
    priceRange: [
      Number(searchParams.get("minPrice")) || 0,
      Number(searchParams.get("maxPrice")) || 1000,
    ],
    propertyTypes: searchParams.get("propertyTypes")?.split(",").filter(Boolean) || [],
    starRatings: searchParams.get("stars")?.split(",").map(Number).filter(Boolean) || [],
    distanceRange: [
      Number(searchParams.get("minDistance")) || 0,
      Number(searchParams.get("maxDistance")) || 50,
    ],
    nearMetro: searchParams.get("nearMetro") === "true",
    hotelAmenities: searchParams.get("hotelAmenities")?.split(",").filter(Boolean) || [],
    roomAmenities: searchParams.get("roomAmenities")?.split(",").filter(Boolean) || [],
    accommodationFeatures: searchParams.get("accommodationFeatures")?.split(",").filter(Boolean) || [],
    meals: searchParams.get("meals")?.split(",").filter(Boolean) || [],
    payments: searchParams.get("payments")?.split(",").filter(Boolean) || [],
    numberOfRooms: searchParams.get("numberOfRooms")?.split(",").filter(Boolean) || [],
    bedTypes: searchParams.get("bedTypes")?.split(",").filter(Boolean) || [],
    districts: searchParams.get("districts")?.split(",").filter(Boolean) || [],
    placesOfInterest: searchParams.get("placesOfInterest")?.split(",").filter(Boolean) || [],
    subwayStations: searchParams.get("subwayStations")?.split(",").filter(Boolean) || [],
    hotelChains: searchParams.get("hotelChains")?.split(",").filter(Boolean) || [],
    reviewRating: searchParams.get("reviewRating") || "any",
    hotelName: searchParams.get("hotelName") || "",
  }));

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (filters.sortBy !== "popular") params.set("sort", filters.sortBy);
    if (filters.favoritesOnly) params.set("favorites", "true");
    if (filters.priceRange[0] > 0) params.set("minPrice", filters.priceRange[0].toString());
    if (filters.priceRange[1] < 1000) params.set("maxPrice", filters.priceRange[1].toString());
    if (filters.propertyTypes.length) params.set("propertyTypes", filters.propertyTypes.join(","));
    if (filters.starRatings.length) params.set("stars", filters.starRatings.join(","));
    if (filters.distanceRange[0] > 0) params.set("minDistance", filters.distanceRange[0].toString());
    if (filters.distanceRange[1] < 50) params.set("maxDistance", filters.distanceRange[1].toString());
    if (filters.nearMetro) params.set("nearMetro", "true");
    if (filters.hotelAmenities.length) params.set("hotelAmenities", filters.hotelAmenities.join(","));
    if (filters.roomAmenities.length) params.set("roomAmenities", filters.roomAmenities.join(","));
    if (filters.accommodationFeatures.length) params.set("accommodationFeatures", filters.accommodationFeatures.join(","));
    if (filters.meals.length) params.set("meals", filters.meals.join(","));
    if (filters.payments.length) params.set("payments", filters.payments.join(","));
    if (filters.numberOfRooms.length) params.set("numberOfRooms", filters.numberOfRooms.join(","));
    if (filters.bedTypes.length) params.set("bedTypes", filters.bedTypes.join(","));
    if (filters.districts.length) params.set("districts", filters.districts.join(","));
    if (filters.placesOfInterest.length) params.set("placesOfInterest", filters.placesOfInterest.join(","));
    if (filters.subwayStations.length) params.set("subwayStations", filters.subwayStations.join(","));
    if (filters.hotelChains.length) params.set("hotelChains", filters.hotelChains.join(","));
    if (filters.reviewRating !== "any") params.set("reviewRating", filters.reviewRating);
    if (filters.hotelName) params.set("hotelName", filters.hotelName);
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [filters, router]);

  // Filter hotels based on all criteria
  const filteredHotels = useMemo(() => {
    let result = [...hotels];

    // Favorites
    if (filters.favoritesOnly) {
      result = result.filter((h) => h.favorite);
    }

    // Price range
    result = result.filter(
      (h) =>
        h.pricePerNight >= filters.priceRange[0] &&
        h.pricePerNight <= filters.priceRange[1]
    );

    // Property types
    if (filters.propertyTypes.length > 0) {
      result = result.filter((h) => filters.propertyTypes.includes(h.propertyType));
    }

    // Star ratings
    if (filters.starRatings.length > 0) {
      result = result.filter((h) => filters.starRatings.includes(h.stars));
    }

    // Distance range
    result = result.filter(
      (h) =>
        h.distanceKm >= filters.distanceRange[0] &&
        h.distanceKm <= filters.distanceRange[1]
    );

    // Near metro
    if (filters.nearMetro) {
      result = result.filter((h) => h.isNearMetro);
    }

    // Hotel amenities
    if (filters.hotelAmenities.length > 0) {
      result = result.filter((h) =>
        filters.hotelAmenities.every((amenity) =>
          h.amenities.hotel.includes(amenity)
        )
      );
    }

    // Room amenities
    if (filters.roomAmenities.length > 0) {
      result = result.filter((h) =>
        filters.roomAmenities.every((amenity) =>
          h.amenities.room.includes(amenity)
        )
      );
    }

    // Accommodation features
    if (filters.accommodationFeatures.length > 0) {
      result = result.filter((h) =>
        filters.accommodationFeatures.every((feature) =>
          h.accommodationFeatures?.includes(feature)
        )
      );
    }

    // Meals
    if (filters.meals.length > 0) {
      result = result.filter((h) => filters.meals.includes(h.meals));
    }

    // Payments
    if (filters.payments.length > 0) {
      result = result.filter((h) => {
        if (filters.payments.includes("now") && (h.paymentType === "now" || h.paymentType === "both")) return true;
        if (filters.payments.includes("on-spot") && (h.paymentType === "on-spot" || h.paymentType === "both")) return true;
        return false;
      });
    }

    // Number of rooms
    if (filters.numberOfRooms.length > 0) {
      result = result.filter((h) => {
        const available = h.rooms?.available || 0;
        return filters.numberOfRooms.some((range) => {
          if (range === "6+") return available >= 6;
          const num = Number(range);
          return available >= num && available < num + 1;
        });
      });
    }

    // Bed types
    if (filters.bedTypes.length > 0) {
      result = result.filter((h) =>
        filters.bedTypes.some((type) => h.bedTypes?.includes(type))
      );
    }

    // Districts
    if (filters.districts.length > 0) {
      result = result.filter((h) => h.district && filters.districts.includes(h.district));
    }

    // Places of interest
    if (filters.placesOfInterest.length > 0) {
      result = result.filter((h) =>
        h.landmarks?.some((landmark) => filters.placesOfInterest.includes(landmark))
      );
    }

    // Hotel chains
    if (filters.hotelChains.length > 0) {
      result = result.filter((h) => h.brand && filters.hotelChains.includes(h.brand));
    }

    // Review rating
    if (filters.reviewRating !== "any") {
      const minRating = Number(filters.reviewRating.replace("+", ""));
      result = result.filter((h) => h.rating >= minRating);
    }

    // Hotel name search
    if (filters.hotelName) {
      const searchLower = filters.hotelName.toLowerCase();
      result = result.filter((h) =>
        h.name.toLowerCase().includes(searchLower)
      );
    }

    // Sort
    switch (filters.sortBy) {
      case "price-asc":
        result.sort((a, b) => a.pricePerNight - b.pricePerNight);
        break;
      case "price-desc":
        result.sort((a, b) => b.pricePerNight - a.pricePerNight);
        break;
      case "distance-asc":
        result.sort((a, b) => a.distanceKm - b.distanceKm);
        break;
      case "rating-desc":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "popular":
      default:
        result.sort((a, b) => b.reviewsCount - a.reviewsCount);
        break;
    }

    return result;
  }, [hotels, filters]);

  // Calculate filter option counts based on current filters
  const filterCounts = useMemo(() => {
    // Helper to count hotels matching a specific additional filter
    const countWithFilter = (additionalFilter: (h: HotelCard) => boolean) => {
      return hotels.filter((h) => {
        // Apply all current filters except the one we're counting
        if (filters.favoritesOnly && !h.favorite) return false;
        if (h.pricePerNight < filters.priceRange[0] || h.pricePerNight > filters.priceRange[1]) return false;
        if (h.distanceKm < filters.distanceRange[0] || h.distanceKm > filters.distanceRange[1]) return false;
        if (filters.hotelName && !h.name.toLowerCase().includes(filters.hotelName.toLowerCase())) return false;
        
        // Apply the additional filter
        return additionalFilter(h);
      }).length;
    };

    // Extract unique values from hotels
    const propertyTypes = [...new Set(hotels.map((h) => h.propertyType))];
    const districts = [...new Set(hotels.map((h) => h.district).filter(Boolean))];
    const brands = [...new Set(hotels.map((h) => h.brand).filter(Boolean))];
    const allHotelAmenities = [...new Set(hotels.flatMap((h) => h.amenities.hotel))];
    const allRoomAmenities = [...new Set(hotels.flatMap((h) => h.amenities.room))];
    const allAccommodationFeatures = [...new Set(hotels.flatMap((h) => h.accommodationFeatures || []))];
    const allLandmarks = [...new Set(hotels.flatMap((h) => h.landmarks || []))];
    const allBedTypes = [...new Set(hotels.flatMap((h) => h.bedTypes || []))];

    return {
      propertyTypes: propertyTypes.map((type) => ({
        value: type,
        label: type,
        count: countWithFilter((h) => h.propertyType === type),
      })),
      districts: districts.map((district) => ({
        value: district as string,
        label: district as string,
        count: countWithFilter((h) => h.district === district),
      })).sort((a, b) => a.label.localeCompare(b.label)),
      hotelChains: brands.map((brand) => ({
        value: brand as string,
        label: brand as string,
        count: countWithFilter((h) => h.brand === brand),
      })).sort((a, b) => a.label.localeCompare(b.label)),
      hotelAmenities: allHotelAmenities.map((amenity) => ({
        value: amenity,
        label: amenity,
        count: countWithFilter((h) => h.amenities.hotel.includes(amenity)),
      })).sort((a, b) => b.count - a.count),
      roomAmenities: allRoomAmenities.map((amenity) => ({
        value: amenity,
        label: amenity,
        count: countWithFilter((h) => h.amenities.room.includes(amenity)),
      })).sort((a, b) => b.count - a.count),
      accommodationFeatures: allAccommodationFeatures.map((feature) => ({
        value: feature,
        label: feature,
        count: countWithFilter((h) => h.accommodationFeatures?.includes(feature)),
      })).sort((a, b) => b.count - a.count),
      placesOfInterest: allLandmarks.map((landmark) => ({
        value: landmark,
        label: landmark,
        count: countWithFilter((h) => h.landmarks?.includes(landmark)),
      })).sort((a, b) => b.count - a.count),
      bedTypes: allBedTypes.map((type) => ({
        value: type,
        label: type,
        count: countWithFilter((h) => h.bedTypes?.includes(type)),
      })).sort((a, b) => b.count - a.count),
      starRatings: [0, 1, 2, 3, 4, 5].map((stars) => ({
        value: stars.toString(),
        label: stars === 0 ? "Unrated" : `${stars} Star${stars > 1 ? "s" : ""}`,
        count: countWithFilter((h) => h.stars === stars),
      })),
      reviewRatings: [
        { value: "any", label: "Any rating", count: hotels.length },
        { value: "5+", label: "5.0+", count: countWithFilter((h) => h.rating >= 5) },
        { value: "6+", label: "6.0+", count: countWithFilter((h) => h.rating >= 6) },
        { value: "7+", label: "7.0+", count: countWithFilter((h) => h.rating >= 7) },
        { value: "8+", label: "8.0+", count: countWithFilter((h) => h.rating >= 8) },
        { value: "9+", label: "9.0+", count: countWithFilter((h) => h.rating >= 9) },
      ],
      meals: [
        { value: "none", label: "No meals", count: countWithFilter((h) => h.meals === "none") },
        { value: "breakfast", label: "Breakfast", count: countWithFilter((h) => h.meals === "breakfast") },
        { value: "half-board", label: "Half Board", count: countWithFilter((h) => h.meals === "half-board") },
        { value: "full-board", label: "Full Board", count: countWithFilter((h) => h.meals === "full-board") },
        { value: "all-inclusive", label: "All Inclusive", count: countWithFilter((h) => h.meals === "all-inclusive") },
      ],
      payments: [
        { value: "now", label: "Pay Now", count: countWithFilter((h) => h.paymentType === "now" || h.paymentType === "both") },
        { value: "on-spot", label: "Pay at Hotel", count: countWithFilter((h) => h.paymentType === "on-spot" || h.paymentType === "both") },
      ],
      numberOfRooms: [
        { value: "1", label: "1 room", count: countWithFilter((h) => (h.rooms?.available || 0) >= 1) },
        { value: "2", label: "2 rooms", count: countWithFilter((h) => (h.rooms?.available || 0) >= 2) },
        { value: "3", label: "3 rooms", count: countWithFilter((h) => (h.rooms?.available || 0) >= 3) },
        { value: "4", label: "4 rooms", count: countWithFilter((h) => (h.rooms?.available || 0) >= 4) },
        { value: "5", label: "5 rooms", count: countWithFilter((h) => (h.rooms?.available || 0) >= 5) },
        { value: "6+", label: "6+ rooms", count: countWithFilter((h) => (h.rooms?.available || 0) >= 6) },
      ],
    };
  }, [hotels, filters]);

  const updateFilter = <K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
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
    });
  };

  return {
    filters,
    filteredHotels,
    filterCounts,
    updateFilter,
    resetFilters,
  };
}


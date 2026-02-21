import type { HotelCard, FlightCard, TripCard, SearchFilters } from "./types"

export function filterHotels(hotels: HotelCard[], filters: SearchFilters): HotelCard[] {
  return hotels.filter((hotel) => {
    if (filters.hotelName && !hotel.name.toLowerCase().includes(filters.hotelName.toLowerCase())) {
      return false
    }
    if (hotel.pricePerNight < filters.priceRange.min || hotel.pricePerNight > filters.priceRange.max) {
      return false
    }
    if (filters.starRating && filters.starRating.length > 0 && !filters.starRating.includes(hotel.stars)) {
      return false
    }
    if (filters.ratingByReviews && filters.ratingByReviews !== "any") {
      const minRating = parseFloat(filters.ratingByReviews.replace("+", ""))
      if (hotel.rating < minRating) {
        return false
      }
    }
    if (filters.freeCancellation && !hotel.freeCancellation) {
      return false
    }
    if (filters.distanceFromCenter) {
      if (hotel.distanceKm < filters.distanceFromCenter.min || hotel.distanceKm > filters.distanceFromCenter.max) {
        return false
      }
    }
    if (filters.nearMetro && !hotel.isNearMetro) {
      return false
    }
    if (filters.facilities?.hotel && filters.facilities.hotel.length > 0) {
      const hasRequiredFacilities = filters.facilities.hotel.every((facility) =>
        hotel.amenities.hotel.includes(facility),
      )
      if (!hasRequiredFacilities) return false
    }
    if (filters.facilities?.room && filters.facilities.room.length > 0) {
      const hasRequiredRoomFeatures = filters.facilities.room.every((feature) => hotel.amenities.room.includes(feature))
      if (!hasRequiredRoomFeatures) return false
    }
    if (filters.districts && filters.districts.length > 0 && hotel.district) {
      if (!filters.districts.includes(hotel.district)) return false
    }
    if (filters.propertyType && filters.propertyType.length > 0) {
      if (!filters.propertyType.includes(hotel.propertyType)) return false
    }
    if (filters.meals && filters.meals.length > 0) {
      if (!filters.meals.includes(hotel.meals)) return false
    }
    if (filters.accommodationFeatures && filters.accommodationFeatures.length > 0) {
      const hasRequiredFeatures = filters.accommodationFeatures.every((feature) =>
        hotel.accommodationFeatures?.includes(feature)
      )
      if (!hasRequiredFeatures) return false
    }
    if (filters.bedTypes && filters.bedTypes.length > 0) {
      const hasRequiredBedTypes = filters.bedTypes.every((bedType) =>
        hotel.bedTypes?.includes(bedType)
      )
      if (!hasRequiredBedTypes) return false
    }
    if (filters.landmarks && filters.landmarks.length > 0) {
      const hasRequiredLandmarks = filters.landmarks.every((landmark) =>
        hotel.landmarks?.includes(landmark)
      )
      if (!hasRequiredLandmarks) return false
    }
    if (filters.brands && filters.brands.length > 0) {
      if (!filters.brands.includes(hotel.brand || "")) return false
    }
    if (filters.certificates && filters.certificates.length > 0) {
      const hasRequiredCertificates = filters.certificates.every((certificate) =>
        hotel.certificates?.includes(certificate)
      )
      if (!hasRequiredCertificates) return false
    }
    if (filters.numberOfRooms && filters.numberOfRooms > 0) {
      if (!hotel.rooms || hotel.rooms.available < filters.numberOfRooms) {
        return false
      }
    }
    return true
  })
}

export function filterFlights(flights: FlightCard[], filters: SearchFilters): FlightCard[] {
  return flights.filter((flight) => {
    if (flight.priceTotal < filters.priceRange.min || flight.priceTotal > filters.priceRange.max) {
      return false
    }
    if (filters.stops && filters.stops.length > 0 && !filters.stops.includes(flight.stops)) {
      return false
    }
    if (filters.airlines && filters.airlines.length > 0) {
      const hasRequiredAirline = flight.airlines.some((airline) => filters.airlines!.includes(airline.code))
      if (!hasRequiredAirline) return false
    }
    return true
  })
}

export function filterHolidays(holidays: TripCard[], filters: SearchFilters): TripCard[] {
  return holidays.filter((holiday) => {
    if (holiday.pricePerPerson < filters.priceRange.min || holiday.pricePerPerson > filters.priceRange.max) {
      return false
    }
    if (filters.durationRange) {
      if (holiday.durationDays < filters.durationRange.min || holiday.durationDays > filters.durationRange.max) {
        return false
      }
    }
    if (filters.interests && filters.interests.length > 0) {
      const hasRequiredInterests = filters.interests.some((interest) => holiday.interests.includes(interest))
      if (!hasRequiredInterests) return false
    }
    return true
  })
}

export function sortResults<T extends HotelCard | FlightCard | TripCard>(
  results: T[],
  sortBy: SearchFilters["sortBy"],
): T[] {
  const sorted = [...results]
  switch (sortBy) {
    case "price-low":
      return sorted.sort((a, b) => {
        const priceA = "pricePerNight" in a ? a.pricePerNight : "priceTotal" in a ? a.priceTotal : a.pricePerPerson
        const priceB = "pricePerNight" in b ? b.pricePerNight : "priceTotal" in b ? b.priceTotal : b.pricePerPerson
        return priceA - priceB
      })
    case "price-high":
      return sorted.sort((a, b) => {
        const priceA = "pricePerNight" in a ? a.pricePerNight : "priceTotal" in a ? a.priceTotal : a.pricePerPerson
        const priceB = "pricePerNight" in b ? b.pricePerNight : "priceTotal" in b ? b.priceTotal : b.pricePerPerson
        return priceB - priceA
      })
    case "distance":
      return sorted.sort((a, b) => {
        const distanceA = "distanceKm" in a ? a.distanceKm : 0
        const distanceB = "distanceKm" in b ? b.distanceKm : 0
        return distanceA - distanceB
      })
    case "rating":
      return sorted.sort((a, b) => {
        const ratingA = "rating" in a ? a.rating : 0
        const ratingB = "rating" in b ? b.rating : 0
        return ratingB - ratingA
      })
    default:
      return sorted
  }
}

export function buildSearchUrl(
  type: "hotels" | "flights" | "holidays",
  filters: Partial<SearchFilters>,
  query?: string,
): string {
  const params = new URLSearchParams()
  params.set("type", type)
  if (query) params.set("q", query)
  if (filters.sortBy) params.set("sort", filters.sortBy)
  if (filters.priceRange) {
    params.set("minPrice", filters.priceRange.min.toString())
    params.set("maxPrice", filters.priceRange.max.toString())
  }
  if (filters.starRating && filters.starRating.length > 0) params.set("stars", filters.starRating.join(","))
  if (filters.freeCancellation) params.set("freeCancellation", "true")
  if (filters.nearMetro) params.set("nearMetro", "true")
  if (filters.distanceFromCenter) {
    params.set("minDistance", filters.distanceFromCenter.min.toString())
    params.set("maxDistance", filters.distanceFromCenter.max.toString())
  }
  if (filters.districts && filters.districts.length > 0) params.set("districts", filters.districts.join(","))
  if (filters.propertyType && filters.propertyType.length > 0) params.set("propertyType", filters.propertyType.join(","))
  if (filters.stops && filters.stops.length > 0) params.set("stops", filters.stops.join(","))
  if (filters.airlines && filters.airlines.length > 0) params.set("airlines", filters.airlines.join(","))
  if (filters.durationRange) {
    params.set("minDuration", filters.durationRange.min.toString())
    params.set("maxDuration", filters.durationRange.max.toString())
  }
  if (filters.interests && filters.interests.length > 0) params.set("interests", filters.interests.join(","))
  if (filters.facilities?.hotel && filters.facilities.hotel.length > 0) params.set("hotelFacilities", filters.facilities.hotel.join(","))
  if (filters.facilities?.room && filters.facilities.room.length > 0) params.set("roomFacilities", filters.facilities.room.join(","))
  if (filters.hotelName) params.set("hotelName", filters.hotelName)
  if (filters.ratingByReviews && filters.ratingByReviews !== "any") {
    params.set("rating", filters.ratingByReviews)
  }
  return `/search?${params.toString()}`
}

export function parseSearchUrl(searchParams: URLSearchParams): {
  type: "hotels" | "flights" | "holidays"
  query?: string
  filters: Partial<SearchFilters>
} {
  const type = (searchParams.get("type") as "hotels" | "flights" | "holidays") || "hotels"
  const query = searchParams.get("q") || undefined
  const filters: Partial<SearchFilters> = {}
  const sortBy = searchParams.get("sort") as SearchFilters["sortBy"]
  if (sortBy) filters.sortBy = sortBy
  const minPrice = searchParams.get("minPrice")
  const maxPrice = searchParams.get("maxPrice")
  if (minPrice && maxPrice) {
    filters.priceRange = { min: Number.parseInt(minPrice), max: Number.parseInt(maxPrice) }
  }
  const stars = searchParams.get("stars")
  if (stars) filters.starRating = stars.split(",").map(Number)
  const freeCancellation = searchParams.get("freeCancellation")
  if (freeCancellation === "true") filters.freeCancellation = true
  const nearMetro = searchParams.get("nearMetro")
  if (nearMetro === "true") filters.nearMetro = true
  const minDistance = searchParams.get("minDistance")
  const maxDistance = searchParams.get("maxDistance")
  if (minDistance && maxDistance) filters.distanceFromCenter = { min: Number.parseInt(minDistance), max: Number.parseInt(maxDistance) }
  const districts = searchParams.get("districts")
  if (districts) filters.districts = districts.split(",")
  const propertyType = searchParams.get("propertyType")
  if (propertyType) filters.propertyType = propertyType.split(",")
  const stops = searchParams.get("stops")
  if (stops) filters.stops = stops.split(",").map(Number)
  const airlines = searchParams.get("airlines")
  if (airlines) filters.airlines = airlines.split(",")
  const minDuration = searchParams.get("minDuration")
  const maxDuration = searchParams.get("maxDuration")
  if (minDuration && maxDuration) filters.durationRange = { min: Number.parseInt(minDuration), max: Number.parseInt(maxDuration) }
  const interests = searchParams.get("interests")
  if (interests) filters.interests = interests.split(",")
  const hotelFacilities = searchParams.get("hotelFacilities")
  const roomFacilities = searchParams.get("roomFacilities")
  if (hotelFacilities || roomFacilities) {
    filters.facilities = { hotel: [], room: [] }
    if (hotelFacilities) filters.facilities.hotel = hotelFacilities.split(",")
    if (roomFacilities) filters.facilities.room = roomFacilities.split(",")
  }
  const hotelName = searchParams.get("hotelName")
  if (hotelName) filters.hotelName = hotelName
  const ratingByReviews = searchParams.get("rating")
  if (ratingByReviews) filters.ratingByReviews = ratingByReviews
  return { type, query, filters }
}

export function getShareableSearchUrl(
  type: "hotels" | "flights" | "holidays",
  filters: Partial<SearchFilters>,
  query?: string,
  baseUrl?: string,
): string {
  const searchUrl = buildSearchUrl(type, filters, query)
  const base = baseUrl || (typeof window !== "undefined" ? window.location.origin : "")
  return `${base}${searchUrl}`
}

export function syncFiltersWithUrl(
  filters: SearchFilters,
  type: "hotels" | "flights" | "holidays",
  router: any,
  searchParams: URLSearchParams,
) {
  const newUrl = buildSearchUrl(type, filters)
  const currentUrl = `/search?${searchParams.toString()}`
  if (newUrl !== currentUrl) {
    router.push(newUrl, { scroll: false })
  }
}



export interface HotelsSearchData {
  destination: string
  checkIn: string
  checkOut: string
  rooms: Array<{
    adults: number
    children: Array<{ age: number }>
  }>
  citizenship?: string
  stars?: string[]
  roomType?: string[]
  freeCancellation: boolean
}

export interface FlightSegment {
  from: string
  to: string
  departDate: string
}

export interface FlightsSearchData {
  from: string
  to: string
  tripType: "one-way" | "round-trip" | "multi-city"
  departDate: string
  returnDate?: string
  segments?: FlightSegment[]
  pax: {
    adults: number
    children: number
    infants: number
  }
  cabin: "economy" | "premium" | "business" | "first"
  nonStopOnly: boolean
  citizenship?: string
  preferredAirlines?: string[]
}

export interface TripsSearchData {
  destination: string
  startDate: string
  endDate: string
  travelers: {
    adults: number
    children: Array<{ age: number }>
  }
  pickup?: string
  budget?: string
  interests: string[]
  flexibleDates: boolean
  freeCancellation: boolean
}

export interface Language {
  code: string
  name: string
  nativeName: string
  dir: "ltr" | "rtl"
}

export interface Currency {
  code: string
  symbol: string
  name: string
}

export interface HotelCard {
  id: string
  name: string
  city: string
  rating: number
  reviewsCount: number
  stars: number
  distanceKm: number
  isNearMetro: boolean
  amenities: {
    hotel: string[]
    room: string[]
  }
  pricePerNight: number
  currency: string
  badges: string[]
  images: string[]
  favorite: boolean
  district?: string
  landmarks?: string[]
  bedTypes?: string[]
  brand?: string
  propertyType: string
  accommodationFeatures?: string[]
  certificates?: string[]
  meals: "none" | "breakfast" | "half-board" | "full-board" | "all-inclusive"
  freeCancellation: boolean
  paymentType: "now" | "on-spot" | "both"
  rooms?: {
    available: number
    total: number
  }
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface FlightCard {
  id: string
  from: string
  to: string
  fromCode: string
  toCode: string
  depart: string
  return?: string
  duration: string
  stops: number
  airlines: Array<{
    name: string
    code: string
    logo: string
  }>
  baggage: {
    included: boolean
    hand: boolean
    checked: boolean
  }
  cabin: "economy" | "premium" | "business" | "first"
  priceTotal: number
  currency: string
  badges: string[]
  images: string[]
  favorite: boolean
  fareFamily?: "light" | "standard" | "flex"
  maxDuration?: string
  departureTimeWindow?: string
  returnTimeWindow?: string
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface TripCard {
  id: string
  title: string
  destination: string
  durationDays: number
  rating: number
  reviewsCount: number
  pricePerPerson: number
  currency: string
  badges: string[]
  images: string[]
  interests: string[]
  favorite: boolean
  groupSize?: {
    min: number
    max: number
  }
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface SearchFilters {
  sortBy: "price-low" | "price-high" | "distance" | "rating"
  priceRange: { min: number; max: number }
  starRating?: number[]
  freeCancellation?: boolean
  available?: boolean
  payNow?: boolean
  payOnSpot?: boolean
  distanceFromCenter?: { min: number; max: number }
  nearMetro?: boolean
  facilities?: { hotel: string[]; room: string[] }
  numberOfRooms?: number
  districts?: string[]
  landmarks?: string[]
  bedTypes?: string[]
  brands?: string[]
  propertyType?: string[]
  accommodationFeatures?: string[]
  certificates?: string[]
  meals?: string[]
  stops?: number[]
  airlines?: string[]
  departureTime?: string[]
  returnTime?: string[]
  maxDuration?: number
  baggage?: string[]
  interests?: string[]
  durationRange?: { min: number; max: number }
  groupSize?: number
  hotelName?: string
  ratingByReviews?: string
}



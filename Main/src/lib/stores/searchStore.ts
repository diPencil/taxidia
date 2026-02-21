import { create } from "zustand";

export interface SearchFilters {
  priceRange: [number, number];
  stars: number[];
  meals: string[];
  cancellation: boolean;
  propertyType: string[];
  facilities: string[];
  districts: string[];
  paymentOptions: string[];
}

export interface SearchParams {
  destination: string;
  checkIn: string;
  checkOut: string;
  rooms: number;
  adults: number;
  children: number;
  childrenAges: number[];
  citizenship?: string;
  filters?: SearchFilters;
}

export interface Hotel {
  id: string;
  name: string;
  stars: number;
  address: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  propertyType?: string;
  district?: string;
  chain?: string;
  nearMetro?: boolean;
  images: string[];
  amenities: string[];
  facilitiesAtHotel?: string[];
  facilitiesInRoom?: string[];
  rooms: Room[];
  distance?: number;
  rating?: number;
  reviewCount?: number;
  numRooms?: number;
  placesOfInterest?: string[];
  poiDistances?: { name: string; distanceKm: number }[];
}

export interface Room {
  key: string;
  type: string;
  mealPlan: string;
  cancellationPolicy: any;
  price: number;
  currency: string;
  availability: number;
  provider: string;
  providerHotelId: string;
  providerRoomId: string;
  features: string[];
  size?: number;
  bedType?: string;
  maxOccupancy: number;
  freeCancellation: boolean;
  payLater: boolean;
  bestPrice: boolean;
}

export interface SearchResult {
  hotels: Hotel[];
  totalResults: number;
  searchId: string;
  cached: boolean;
  searchTime: number;
}

interface SearchState {
  searchParams: SearchParams | null;
  searchResults: SearchResult | null;
  selectedHotel: Hotel | null;
  selectedRoom: Room | null;
  isLoading: boolean;
  error: string | null;
  setSearchParams: (params: SearchParams) => void;
  setSearchResults: (results: SearchResult) => void;
  setSelectedHotel: (hotel: Hotel | null) => void;
  setSelectedRoom: (room: Room | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearSearch: () => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  searchParams: null,
  searchResults: null,
  selectedHotel: null,
  selectedRoom: null,
  isLoading: false,
  error: null,
  setSearchParams: (searchParams) => set({ searchParams }),
  setSearchResults: (searchResults) => set({ searchResults }),
  setSelectedHotel: (selectedHotel) => set({ selectedHotel }),
  setSelectedRoom: (selectedRoom) => set({ selectedRoom }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearSearch: () =>
    set({
      searchParams: null,
      searchResults: null,
      selectedHotel: null,
      selectedRoom: null,
      error: null,
    }),
}));

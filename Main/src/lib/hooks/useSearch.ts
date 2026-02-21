import { useMutation, useQuery } from "@tanstack/react-query";
import { apiClient } from "../api/client";
import { useSearchStore } from "../stores/searchStore";
import { SearchData } from "../validation/search";
import { SearchFilters } from "../types";
import { getHotelById, getRoomsByHotelId } from "../hotel-data";

export const useSearch = () => {
  const setSearchResults = useSearchStore((state) => state.setSearchResults);
  const setLoading = useSearchStore((state) => state.setLoading);
  const setError = useSearchStore((state) => state.setError);

  return useMutation({
    mutationFn: async (
      data: SearchData & { filters?: Partial<SearchFilters> }
    ) => {
      setLoading(true);
      setError(null);
      return apiClient.post("/search", data);
    },
    onSuccess: (data) => {
      setSearchResults(data);
    },
    onError: (error: any) => {
      setError(error.message || "Search failed");
    },
    onSettled: () => setLoading(false),
  });
};

const buildMockHotelDetails = (hotelId: string) => {
  const mockHotel = getHotelById(hotelId);
  if (!mockHotel) {
    return null;
  }

  const mockRooms = getRoomsByHotelId(hotelId) || [];
  const rooms = mockRooms.map((room) => {
    const lowestPrice =
      room.bookingTypes.length > 0
        ? Math.min(...room.bookingTypes.map((bt) => bt.price))
        : 0;
    const currency =
      room.bookingTypes.length > 0
        ? room.bookingTypes[0].currency
        : mockHotel.currency;

    return {
      id: room.id,
      key: room.id,
      name: room.name,
      type: room.type,
      price: lowestPrice,
      currency,
      maxOccupancy: room.maxOccupancy,
      bedTypes: room.bedTypes,
      bedType: room.bedTypes?.[0] || "King Bed",
      features: room.amenities || [],
      mealPlan: room.bookingTypes[0]?.meals || "Room Only",
      availability: 5,
      size: null,
      amenities: room.amenities,
      images: room.images,
      bookingTypes: room.bookingTypes.map((bt) => ({
        id: bt.id,
        name: bt.name,
        description: bt.description,
        price: bt.price,
        currency: bt.currency,
        cancellationPolicy: bt.cancellationPolicy,
        meals: bt.meals,
        paymentTiming: bt.paymentTiming,
      })),
    };
  });

  return {
    id: mockHotel.id,
    name: mockHotel.name,
    description: (mockHotel as any).description || "",
    address: (mockHotel as any).address || `${mockHotel.city}`,
    city: mockHotel.city,
    country: (mockHotel as any).country || "",
    latitude: mockHotel.coordinates?.lat || null,
    longitude: mockHotel.coordinates?.lng || null,
    stars: mockHotel.stars,
    rating: mockHotel.rating,
    reviewCount: mockHotel.reviewsCount,
    amenities: mockHotel.amenities.hotel || [],
    roomAmenities: mockHotel.amenities.room || [],
    images: mockHotel.images || [],
    rooms: Array.isArray(rooms) ? rooms : [],
    pricePerNight: mockHotel.pricePerNight,
    currency: mockHotel.currency,
    freeCancellation: mockHotel.freeCancellation,
    paymentType: mockHotel.paymentType,
  };
};

export const getHotelDetailsFromMock = (hotelId: string) =>
  buildMockHotelDetails(hotelId);

export const useHotelDetails = (hotelId: string, initialData?: any) => {
  return useQuery({
    queryKey: ["hotel", hotelId],
    queryFn: async () => {
      try {
        // Try to fetch from API first
        const response = await apiClient.get(`/hotels/${hotelId}`);
        // Ensure rooms is always an array and has key field
        if (response) {
          if (!Array.isArray(response.rooms)) {
            response.rooms = [];
          } else {
            // Ensure each room has all required fields
            response.rooms = response.rooms.map((room: any) => ({
              ...room,
              key:
                room.key || room.id || room.room_id || `room-${Math.random()}`,
              features: room.features || room.amenities || [],
              mealPlan: room.mealPlan || room.meal_plan || "Room Only",
              availability: room.availability || 5,
              bedType:
                room.bedType ||
                room.bed_type ||
                room.bedTypes?.[0] ||
                "King Bed",
              size: room.size || null,
            }));
          }
        } else {
          // If response is null/undefined, ensure we have a default structure
          throw new Error("Invalid API response");
        }
        return response;
      } catch (error) {
        // Fall back to mock data if API fails
        const mockHotelDetails = buildMockHotelDetails(hotelId);
        if (!mockHotelDetails) {
          throw new Error("Hotel not found");
        }
        return mockHotelDetails;
      }
    },
    enabled: !!hotelId,
    initialData,
  });
};

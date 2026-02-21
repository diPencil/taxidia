"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getHotelDetailsFromMock,
  useHotelDetails,
} from "@/lib/hooks/useSearch";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  MapPin,
  Star,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Waves,
  Shield,
  Users,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import Image from "next/image";
import { sidebarAds } from "@/lib/data/ads";
import Link from "next/link";
import { RealMap } from "@/components/search/real-map";
import type { HotelCard } from "@/lib/types";

const FALLBACK_ROOM_IMAGES = [
  "/luxury-hotel-london.jpg",
  "/modern-business-district-skyline.jpg",
  "/boutique-hotel-london.jpg",
];

export default function HotelDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const hotelId = params.id as string;
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [selectedBookingOptions, setSelectedBookingOptions] = useState<
    Record<string, string>
  >({});
  const [roomCarouselIndices, setRoomCarouselIndices] = useState<
    Record<string, number>
  >({});
  const [expandedRoomId, setExpandedRoomId] = useState<string | null>(null);
  const [expandedImageIndex, setExpandedImageIndex] = useState(0);
  const [selectedTab, setSelectedTab] = useState("overview");
  const [reviewsPage, setReviewsPage] = useState(1);
  const REVIEWS_PER_PAGE = 5;
  const mockReviews = Array.from({ length: 18 }).map((_, i) => ({
    id: `r${i + 1}`,
    author: `Guest ${i + 1}`,
    rating: 4 + ((i % 3) - 1) * 0.5,
    date: "2025-10-01",
    text: "Great location and friendly staff. Rooms were clean and comfortable. Would stay again!",
  }));

  const initialHotelDetails = useMemo(
    () => (hotelId ? getHotelDetailsFromMock(hotelId) : null),
    [hotelId]
  );
  const {
    data: hotel,
    isLoading,
    error,
  } = useHotelDetails(hotelId, initialHotelDetails || undefined);

  const handleContinueToBooking = () => {
    if (!selectedRoom) {
      alert("Please select a room first");
      return;
    }
    const fallbackBookingId =
      hotel.rooms?.find((room: any) => room.key === selectedRoom)
        ?.bookingTypes?.[0]?.id ?? null;
    const bookingTypeId =
      selectedBookingOptions[selectedRoom] ?? fallbackBookingId;
    if (!bookingTypeId) {
      alert("Please choose a booking option");
      return;
    }
    router.push(
      `/order?id=${hotelId}&room=${selectedRoom}&option=${bookingTypeId}`
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-64 bg-gray-200 rounded mb-6"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-32 bg-gray-200 rounded"></div>
                ))}
              </div>
              <div className="h-96 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Hotel Not Found
            </h2>
            <p className="text-gray-600 mb-4">
              The hotel you're looking for doesn't exist.
            </p>
            <Link href="/search">
              <Button>Back to Search</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency.toUpperCase(),
    }).format(price);
  };

  const renderStars = (stars: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < stars ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  const getAmenityIcon = (amenity: string) => {
    const iconMap: { [key: string]: any } = {
      wifi: Wifi,
      parking: Car,
      restaurant: Coffee,
      gym: Dumbbell,
      pool: Waves,
      security: Shield,
    };
    return iconMap[amenity.toLowerCase()] || Coffee;
  };

  const getRoomImages = (room: any) => {
    if (!room) return FALLBACK_ROOM_IMAGES;
    const provided = Array.isArray(room.images)
      ? room.images.filter(Boolean)
      : [];
    if (provided.length > 0) {
      return provided;
    }
    return FALLBACK_ROOM_IMAGES;
  };

  const mapHotels = useMemo<HotelCard[]>(() => {
    if (!hotel.latitude || !hotel.longitude) {
      return [];
    }

    const paymentType: HotelCard["paymentType"] =
      hotel.paymentType === "on-spot" ||
      hotel.paymentType === "both" ||
      hotel.paymentType === "now"
        ? (hotel.paymentType as HotelCard["paymentType"])
        : "now";

    return [
      {
        id: hotel.id,
        name: hotel.name,
        city: hotel.city ?? "",
        rating: hotel.rating ?? 0,
        reviewsCount: hotel.reviewCount ?? 0,
        stars: hotel.stars ?? 0,
        distanceKm: 0,
        isNearMetro: false,
        amenities: {
          hotel: Array.isArray(hotel.amenities)
            ? hotel.amenities
            : (hotel.amenities as any)?.hotel ?? [],
          room: Array.isArray((hotel as any).roomAmenities)
            ? (hotel as any).roomAmenities
            : (hotel.amenities as any)?.room ?? [],
        },
        pricePerNight: hotel.pricePerNight ?? hotel.rooms?.[0]?.price ?? 0,
        currency: hotel.currency ?? hotel.rooms?.[0]?.currency ?? "USD",
        badges: [],
        images: hotel.images ?? [],
        favorite: false,
        propertyType: "hotel",
        meals: "none",
        freeCancellation: Boolean(hotel.freeCancellation),
        paymentType,
        rooms: hotel.rooms?.length
          ? { available: hotel.rooms.length, total: hotel.rooms.length }
          : undefined,
        coordinates: {
          lat: hotel.latitude,
          lng: hotel.longitude,
        },
      },
    ];
  }, [hotel]);

  const expandedRoom = useMemo(() => {
    if (!expandedRoomId) return null;
    return (hotel.rooms || []).find(
      (room: any) => room.key === expandedRoomId
    ) as any;
  }, [expandedRoomId, hotel]);

  const expandedRoomImages = expandedRoom
    ? getRoomImages(expandedRoom)
    : FALLBACK_ROOM_IMAGES;
  const expandedImagesCount = expandedRoomImages.length || 1;
  const normalizedExpandedIndex =
    ((expandedImageIndex % expandedImagesCount) + expandedImagesCount) %
    expandedImagesCount;
  const expandedImage =
    expandedRoomImages[normalizedExpandedIndex] ?? FALLBACK_ROOM_IMAGES[0];

  const handleExpandedNavigation = (direction: 1 | -1) => {
    if (expandedImagesCount <= 1) return;
    setExpandedImageIndex((prev) => {
      const next =
        ((prev + direction) % expandedImagesCount) + expandedImagesCount;
      return next % expandedImagesCount;
    });
  };

  const handleExpandedThumbnail = (index: number) => {
    setExpandedImageIndex(index);
  };

  useEffect(() => {
    if (!hotel.rooms) return;

    setSelectedBookingOptions((prev) => {
      const next = { ...prev };
      const validKeys = new Set<string>();
      for (const room of hotel.rooms as any[]) {
        validKeys.add(room.key);
        if (room.bookingTypes?.length && !next[room.key]) {
          next[room.key] = room.bookingTypes[0].id;
        }
      }
      for (const key of Object.keys(next)) {
        if (!validKeys.has(key)) {
          delete next[key];
        }
      }
      return next;
    });

    setRoomCarouselIndices((prev) => {
      const next = { ...prev };
      const validKeys = new Set<string>();
      for (const room of hotel.rooms as any[]) {
        validKeys.add(room.key);
        const images = getRoomImages(room);
        const length = images.length || 1;
        const current = next[room.key] ?? 0;
        next[room.key] = ((current % length) + length) % length;
      }
      for (const key of Object.keys(next)) {
        if (!validKeys.has(key)) {
          delete next[key];
        }
      }
      return next;
    });
  }, [hotel]);

  const formatMealPlan = (meal: string | undefined) => {
    switch (meal) {
      case "breakfast":
        return "Breakfast included";
      case "half-board":
        return "Half-board";
      case "full-board":
        return "Full-board";
      case "all-inclusive":
        return "All inclusive";
      case "none":
      default:
        return "Room only";
    }
  };

  const formatCancellationPolicy = (policy: string | undefined) => {
    switch (policy) {
      case "free":
        return "Free cancellation";
      case "partial":
        return "Partial refund";
      case "non-refundable":
        return "Non-refundable";
      default:
        return "Cancellation policy varies";
    }
  };

  return (
    <>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-card shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {hotel.name}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex">{renderStars(hotel.stars)}</div>
                  <span className="text-sm text-muted-foreground">
                    {hotel.stars}
                  </span>
                  {hotel.rating && (
                    <>
                      <span className="text-muted-foreground">•</span>
                      <div className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium">
                        {hotel.rating}/10
                      </div>
                      <span className="hidden md:block text-sm text-muted-foreground">
                        {hotel.reviewCount} reviews
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl md:text-3xl font-bold text-indigo-600">
                  {formatPrice(
                    hotel.rooms?.[0]?.price || hotel.pricePerNight || 0,
                    hotel.rooms?.[0]?.currency || hotel.currency || "USD"
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <div className="mb-8">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {hotel.images?.slice(0, 6).map((image: any, index: any) => (
                    <div
                      key={index}
                      className="relative h-32 md:h-40 rounded-lg overflow-hidden"
                    >
                      <Image
                        src={image}
                        alt={`${hotel.name} - Image ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Tabs */}
              <Tabs value={selectedTab} onValueChange={setSelectedTab}>
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="rooms">Rooms</TabsTrigger>
                  <TabsTrigger value="facilities">Facilities</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <Card>
                    <CardContent>
                      <p className="text-foreground leading-relaxed">
                        Experience luxury and comfort at {hotel.name}, located
                        in the heart of {hotel.city}. Our {hotel.stars}-star
                        hotel offers world-class amenities and exceptional
                        service to make your stay unforgettable.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent>
                      <p className="text-foreground mb-4">{hotel.address}</p>
                      {mapHotels.length > 0 ? (
                        <div className="h-64 rounded-lg overflow-hidden border border-border">
                          <RealMap
                            hotels={mapHotels}
                            selectedHotelId={hotel.id}
                          />
                        </div>
                      ) : (
                        <div className="h-64 bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
                          Location data not available
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Check-in</span>
                          <span>3:00 PM</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Check-out</span>
                          <span>11:00 AM</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Cancellation</span>
                          <span>
                            Free cancellation up to 24 hours before check-in
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="rooms" className="space-y-4">
                  <Card className="px-0 border-0">
                    <CardContent className="px-0">
                      <div className="space-y-4">
                        {(hotel.rooms || []).map((room: any) => {
                          const selectedBookingId =
                            selectedBookingOptions[room.key] ??
                            room.bookingTypes?.[0]?.id;
                          const selectedBookingType = room.bookingTypes?.find(
                            (bt: any) => bt.id === selectedBookingId
                          );
                          const nightlyPrice =
                            selectedBookingType?.price ?? room.price;
                          const nightlyCurrency =
                            selectedBookingType?.currency ?? room.currency;
                          const hasFreeCancellation =
                            selectedBookingType?.cancellationPolicy === "free";
                          const images = getRoomImages(room);
                          const imageCount = images.length;
                          const currentImageIndex =
                            roomCarouselIndices[room.key] ?? 0;
                          const normalizedIndex =
                            imageCount > 0
                              ? ((currentImageIndex % imageCount) +
                                  imageCount) %
                                imageCount
                              : 0;
                          const currentImage =
                            images[normalizedIndex] ?? FALLBACK_ROOM_IMAGES[0];

                          const changeImage = (
                            event: React.MouseEvent<HTMLButtonElement>,
                            direction: 1 | -1
                          ) => {
                            event.stopPropagation();
                            if (imageCount <= 1) return;
                            setRoomCarouselIndices((prev) => {
                              const current = prev[room.key] ?? normalizedIndex;
                              const next =
                                ((current + direction) % imageCount) +
                                imageCount;
                              return {
                                ...prev,
                                [room.key]: next % imageCount,
                              };
                            });
                          };

                          const handleThumbnailClick = (
                            event: React.MouseEvent<HTMLButtonElement>,
                            index: number
                          ) => {
                            event.stopPropagation();
                            setRoomCarouselIndices((prev) => ({
                              ...prev,
                              [room.key]: index,
                            }));
                          };

                          const handleExpandGallery = (
                            event: React.MouseEvent<HTMLButtonElement>
                          ) => {
                            event.stopPropagation();
                            setExpandedRoomId(room.key);
                            setExpandedImageIndex(normalizedIndex);
                          };

                          return (
                            <div
                              key={room.key}
                              className={`border rounded-xl overflow-hidden transition-colors ${
                                selectedRoom === room.key
                                  ? "border-primary bg-primary/10"
                                  : "border-border hover:border-border"
                              }`}
                              onClick={() => {
                                setSelectedRoom(room.key);
                                if (
                                  room.bookingTypes?.length &&
                                  !selectedBookingOptions[room.key]
                                ) {
                                  setSelectedBookingOptions((prev) => ({
                                    ...prev,
                                    [room.key]: room.bookingTypes[0].id,
                                  }));
                                }
                              }}
                            >
                              <div className="flex flex-col md:flex-row md:h-64">
                                <div className="relative h-48 md:h-full md:w-1/3 md:min-w-72 md:flex-none overflow-hidden bg-muted">
                                  <Image
                                    src={currentImage}
                                    alt={`${room.type} image ${
                                      normalizedIndex + 1
                                    }`}
                                    fill
                                    className="object-cover"
                                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 60vw, 90vw"
                                    priority={normalizedIndex === 0}
                                  />
                                  {imageCount > 1 && (
                                    <>
                                      <Button
                                        type="button"
                                        variant="secondary"
                                        size="icon"
                                        onClick={(event) =>
                                          changeImage(event, -1)
                                        }
                                        className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-background/80 text-foreground shadow-sm hover:bg-background"
                                      >
                                        <ChevronLeft className="h-4 w-4" />
                                      </Button>
                                      <Button
                                        type="button"
                                        variant="secondary"
                                        size="icon"
                                        onClick={(event) =>
                                          changeImage(event, 1)
                                        }
                                        className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-background/80 text-foreground shadow-sm hover:bg-background"
                                      >
                                        <ChevronRight className="h-4 w-4" />
                                      </Button>
                                    </>
                                  )}
                                  <Button
                                    type="button"
                                    variant="secondary"
                                    size="icon"
                                    onClick={handleExpandGallery}
                                    className="absolute right-3 top-3 h-8 w-8 rounded-full bg-background/90 text-foreground shadow-sm hover:bg-background"
                                  >
                                    <Maximize2 className="h-4 w-4" />
                                  </Button>
                                  {imageCount > 1 && (
                                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-background/80 text-xs font-medium text-muted-foreground">
                                      {normalizedIndex + 1} / {imageCount}
                                    </div>
                                  )}
                                </div>

                                <div className="flex flex-col md:flex-1 bg-background">
                                  <div className="flex-1 px-4 py-2 space-y-1">
                                    <div className="flex items-start justify-between gap-4">
                                      <div>
                                        <h4 className="font-semibold text-foreground">
                                          {room.type}
                                        </h4>

                                        <div className="text-xs text-muted-foreground mt-1">
                                          {room.availability} rooms left
                                        </div>
                                      </div>
                                      <div className="text-right">
                                        <div className="text-lg md:text-xl font-bold text-foreground">
                                          {formatPrice(
                                            nightlyPrice,
                                            nightlyCurrency
                                          )}
                                        </div>
                                        {hasFreeCancellation && (
                                          <div className="mt-1 text-xs font-medium text-emerald-600">
                                            Free cancellation
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                    <div className="flex flex-nowrap gap-2 overflow-x-auto scrollbar-hide md:scrollbar-default md:border-b md:border-border">
                                      <div className="flex items-center gap-1 shrink-0">
                                        <Users className="w-4 h-4" />
                                        <span>
                                          Max {room.maxOccupancy} guests
                                        </span>
                                      </div>
                                      {room.size && (
                                        <div className="flex items-center gap-1 shrink-0">
                                          <span>{room.size} sq ft</span>
                                        </div>
                                      )}
                                      {room.bedType && (
                                        <div className="flex items-center gap-1 shrink-0">
                                          <span>{room.bedType}</span>
                                        </div>
                                      )}
                                      {room.features.map(
                                        (feature: any, idx: any) => (
                                          <Badge
                                            key={idx}
                                            variant="secondary"
                                            className="text-xs shrink-0"
                                          >
                                            {feature}
                                          </Badge>
                                        )
                                      )}
                                    </div>
                                  </div>

                                  <div className="w-full border-t md:border-t-0 md:border-l border-border px-4 bg-background flex flex-col justify-between gap-3 selected:bg-primary/10">
                                    <div className="space-y-2">
                                      <div className="text-xs font-medium uppercase text-muted-foreground tracking-wide">
                                        Booking options
                                      </div>
                                      <div className="flex gap-2 overflow-x-auto scrollbar-hide md:scrollbar-default md:border-b md:border-border pb-2 md:pb-3">
                                        {room.bookingTypes.map(
                                          (bookingType: any) => {
                                            const isSelected =
                                              selectedBookingId ===
                                              bookingType.id;
                                            return (
                                              <button
                                                key={bookingType.id}
                                                type="button"
                                                onClick={(event) => {
                                                  event.stopPropagation();
                                                  setSelectedRoom(room.key);
                                                  setSelectedBookingOptions(
                                                    (prev) => ({
                                                      ...prev,
                                                      [room.key]:
                                                        bookingType.id,
                                                    })
                                                  );
                                                }}
                                                className={`min-w-48 flex-1 rounded-lg border p-2 text-left transition-all duration-150 ${
                                                  isSelected
                                                    ? "border-primary bg-primary/10 shadow-sm"
                                                    : "border-border hover:border-border bg-background"
                                                }`}
                                              >
                                                <div className="flex items-start justify-between gap-3">
                                                  <div className="space-y-1">
                                                    <div className="text-sm font-semibold text-foreground">
                                                      {bookingType.name}
                                                    </div>
                                                    <div className="text-xs text-muted-foreground capitalize">
                                                      {formatMealPlan(
                                                        bookingType.meals
                                                      )}
                                                    </div>
                                                    <div className="text-xs text-muted-foreground">
                                                      {formatCancellationPolicy(
                                                        bookingType.cancellationPolicy
                                                      )}
                                                    </div>
                                                  </div>
                                                  <div className="text-right">
                                                    <div className="text-sm font-semibold text-indigo-600">
                                                      {formatPrice(
                                                        bookingType.price,
                                                        bookingType.currency
                                                      )}
                                                    </div>
                                                    <div className="text-[10px] text-muted-foreground">
                                                      per night
                                                    </div>
                                                  </div>
                                                </div>
                                              </button>
                                            );
                                          }
                                        )}
                                      </div>
                                    </div>
                                    <Button
                                      size="sm"
                                      className="w-full mb-2"
                                      onClick={(event) => {
                                        event.stopPropagation();
                                        setSelectedRoom(room.key);
                                        handleContinueToBooking();
                                      }}
                                    >
                                      Continue to Booking
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="facilities" className="space-y-4">
                  <Card>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {hotel.amenities.map((amenity: any) => {
                          const Icon = getAmenityIcon(amenity);
                          return (
                            <div
                              key={amenity}
                              className="flex items-center gap-3 p-3 bg-muted rounded-lg"
                            >
                              <Icon className="w-5 h-5 text-indigo-600" />
                              <span className="font-medium">{amenity}</span>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="reviews" className="space-y-4">
                  <Card>
                    <CardContent className="space-y-4">
                      {mockReviews
                        .slice(
                          (reviewsPage - 1) * REVIEWS_PER_PAGE,
                          reviewsPage * REVIEWS_PER_PAGE
                        )
                        .map((review) => (
                          <div key={review.id} className="border-b pb-3">
                            <div className="flex items-center justify-between">
                              <div className="font-medium">{review.author}</div>
                              <div className="text-sm text-muted-foreground">
                                {review.date}
                              </div>
                            </div>
                            <div className="text-yellow-500 text-sm">
                              ⭐ {review.rating.toFixed(1)}
                            </div>
                            <p className="text-sm text-foreground mt-1">
                              {review.text}
                            </p>
                          </div>
                        ))}
                      <div className="flex items-center justify-between pt-2">
                        <button
                          className="px-3 py-1 text-sm border rounded disabled:opacity-50"
                          disabled={reviewsPage === 1}
                          onClick={() =>
                            setReviewsPage((page) => Math.max(1, page - 1))
                          }
                        >
                          Previous
                        </button>
                        <div className="text-sm text-muted-foreground">
                          Page {reviewsPage} of{" "}
                          {Math.ceil(mockReviews.length / REVIEWS_PER_PAGE)}
                        </div>
                        <button
                          className="px-3 py-1 text-sm border rounded disabled:opacity-50"
                          disabled={
                            reviewsPage >=
                            Math.ceil(mockReviews.length / REVIEWS_PER_PAGE)
                          }
                          onClick={() =>
                            setReviewsPage((page) =>
                              Math.min(
                                Math.ceil(
                                  mockReviews.length / REVIEWS_PER_PAGE
                                ),
                                page + 1
                              )
                            )
                          }
                        >
                          Next
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right Sidebar Ads */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-4">
                {sidebarAds.map((ad) => (
                  <Card key={ad.id} className="overflow-hidden gap-1">
                    {ad.imageUrl && (
                      <div className="relative h-32 w-full">
                        <Image
                          src={ad.imageUrl}
                          alt={ad.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <CardContent className="text-sm text-muted-foreground">
                      {ad.content}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog
        open={Boolean(expandedRoomId)}
        onOpenChange={(open) => {
          if (!open) {
            setExpandedRoomId(null);
            setExpandedImageIndex(0);
          }
        }}
      >
        <DialogContent className="max-w-5xl space-y-4" showCloseButton>
          {expandedRoom ? (
            <>
              <DialogHeader className="space-y-1">
                <DialogTitle>{expandedRoom.type}</DialogTitle>
                <DialogDescription>
                  Browse photos of the {expandedRoom.type} at {hotel.name}.
                </DialogDescription>
              </DialogHeader>
              <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
                <Image
                  src={expandedImage}
                  alt={`${expandedRoom.type} image ${
                    normalizedExpandedIndex + 1
                  }`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 60vw, 90vw"
                />
                {expandedImagesCount > 1 && (
                  <>
                    <Button
                      type="button"
                      variant="secondary"
                      size="icon"
                      onClick={(event) => {
                        event.preventDefault();
                        handleExpandedNavigation(-1);
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-background/80 text-foreground shadow-sm hover:bg-background"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="icon"
                      onClick={(event) => {
                        event.preventDefault();
                        handleExpandedNavigation(1);
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-background/80 text-foreground shadow-sm hover:bg-background"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-background/80 text-sm font-medium text-muted-foreground">
                      {normalizedExpandedIndex + 1} / {expandedImagesCount}
                    </div>
                  </>
                )}
              </div>
              {expandedImagesCount > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {expandedRoomImages.map((img: string, idx: number) => (
                    <button
                      key={`expanded-thumb-${idx}`}
                      type="button"
                      onClick={() => handleExpandedThumbnail(idx)}
                      className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-md border transition-colors ${
                        idx === normalizedExpandedIndex
                          ? "border-primary"
                          : "border-border hover:border-primary/60"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${expandedRoom.type} thumbnail ${idx + 1}`}
                        fill
                        className="object-cover"
                        sizes="112px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="py-12 text-center text-muted-foreground">
              No images available for this room.
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import {
  Bed,
  Camera,
  Car,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Heart,
  MapPin,
  Star,
  Users,
  Wifi,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { HotelCard } from "@/lib/types";
import { useApp } from "@/contexts/app-context";
import { useFavorites } from "@/contexts/favorites-context";
import { useSearchStore } from "@/lib/stores/searchStore";

interface HotelResultCardProps {
  hotel: HotelCard;
  onViewDetails: (hotel: HotelCard) => void;
}

export default function HotelResultCard({
  hotel,
  onViewDetails,
}: HotelResultCardProps) {
  const { currentCurrency, t } = useApp();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const setSelectedHotel = useSearchStore((state) => state.setSelectedHotel);
  const setSelectedRoom = useSearchStore((state) => state.setSelectedRoom);
  const setSearchParams = useSearchStore((state) => state.setSearchParams);

  const carouselImages = useMemo(() => {
    const provided = Array.isArray(hotel.images)
      ? hotel.images.filter(Boolean)
      : [];
    const fallback = [
      "/luxury-hotel-london.jpg",
      "/modern-business-district-skyline.jpg",
      "/boutique-hotel-london.jpg",
    ];
    const merged = Array.from(new Set([...provided, ...fallback]));
    if (merged.length >= 2) {
      return merged;
    }
    return [...merged, ...fallback].slice(0, 3);
  }, [hotel.images]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currentCurrency,
    }).format(price);
  };

  const renderStarRating = (stars: number) => (
    <div className="flex items-center gap-1 my-2">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`h-3.5 w-3.5 ${
            index < stars
              ? "fill-amber-500 text-amber-500"
              : "fill-muted text-muted-foreground"
          }`}
        />
      ))}
    </div>
  );

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case "wifi":
        return <Wifi className="h-4 w-4" />;
      case "parking":
        return <Car className="h-4 w-4" />;
      case "restaurant":
        return <Bed className="h-4 w-4" />;
      case "gym":
        return <Dumbbell className="h-4 w-4" />;
      default:
        return <Star className="h-4 w-4" />;
    }
  };

  const handleToggleFavorite = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(hotel.id, "hotel", hotel.name);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? carouselImages.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) =>
      prev === carouselImages.length - 1 ? 0 : prev + 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const handleViewDetails = () => {
    setSelectedHotel({
      id: hotel.id,
      name: hotel.name,
      stars: hotel.stars,
      address: "",
      city: hotel.city,
      country: "",
      latitude: hotel.coordinates?.lat || 0,
      longitude: hotel.coordinates?.lng || 0,
      propertyType: hotel.propertyType,
      district: hotel.district,
      chain: hotel.brand,
      nearMetro: hotel.isNearMetro,
      images: hotel.images || [],
      amenities: hotel.amenities.hotel || [],
      facilitiesAtHotel: hotel.amenities.hotel || [],
      facilitiesInRoom: hotel.amenities.room || [],
      rooms: [],
      distance: hotel.distanceKm,
      rating: hotel.rating,
      reviewCount: hotel.reviewsCount,
      numRooms: hotel.rooms?.total,
      placesOfInterest: hotel.landmarks,
      poiDistances: [],
    });
    setSelectedRoom(null);
    setSearchParams({
      destination: hotel.city,
      checkIn: "",
      checkOut: "",
      rooms: 1,
      adults: 2,
      children: 0,
      childrenAges: [],
      filters: undefined,
    });
    onViewDetails?.(hotel);
  };

  const renderCarousel = (className: string) => {
    if (carouselImages.length === 0) {
      return (
        <div
          className={`relative ${className} overflow-hidden bg-linear-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center`}
        >
          <div className="text-center">
            <Camera className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">
              {t("search.noImagesAvailable") ?? "No images available"}
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className={`relative ${className}`}>
        <Image
          src={carouselImages[currentIndex]}
          alt={`${hotel.name} image ${currentIndex + 1}`}
          fill
          className="object-cover transition-transform duration-500"
          sizes="(min-width: 1024px) 35vw, (min-width: 768px) 45vw, 100vw"
          priority={currentIndex === 0}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />

        {carouselImages.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrevious}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200 dark:border-slate-600 opacity-100 md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={goToNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200 dark:border-slate-600 opacity-100 md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={handleToggleFavorite}
          className="absolute top-2 right-2 h-8 w-8 p-0 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-full transition-all duration-200"
        >
          <Heart
            className={`h-4 w-4 transition ${
              isFavorite(hotel.id) ? "fill-red-500 text-red-500" : ""
            }`}
          />
        </Button>

        {carouselImages.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {carouselImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-white dark:bg-slate-200 shadow-sm"
                    : "bg-white/60 dark:bg-slate-400/60 hover:bg-white/80 dark:hover:bg-slate-300/80"
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  const DesktopContent = () => (
    <div className="flex-1 p-3 md:h-52 lg:h-56 flex flex-col justify-between">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0 space-y-1">
            <h3 className="font-bold text-lg md:text-xl text-foreground leading-tight line-clamp-2">
              {hotel.name}
            </h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              <span>{hotel.city}</span>
              <span className="text-muted-foreground">•</span>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-4 w-4 text-orange-500" />
                <span>
                  {hotel.distanceKm}
                  {t("search.kmFromCenter") ?? "km from center"}
                </span>
              </div>
            </div>
            {renderStarRating(hotel.stars)}
          </div>
          <div className="text-right">
            <div className="flex items-end justify-end my-1">
              <div className="bg-primary text-primary-foreground rounded-lg px-2 py-0.5 text-xs font-semibold flex items-center gap-1">
                <Star className="h-3 w-3 fill-current" />
                <span>{hotel.rating}</span>
              </div>
            </div>
            <span className="text-muted-foreground text-sm">
              ({hotel.reviewsCount.toLocaleString()}{" "}
              {t("search.reviews") ?? "reviews"})
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 my-2">
          {hotel.amenities.hotel.slice(0, 3).map((amenity) => (
            <Badge
              key={amenity}
              className="flex items-center gap-1 bg-orange-50 text-orange-700 border border-orange-200 text-xs"
            >
              {getAmenityIcon(amenity)}
              {amenity}
            </Badge>
          ))}
          {hotel.badges.slice(0, 2).map((badge) => (
            <Badge
              key={badge}
              className="bg-red-50 text-red-700 border border-red-200 text-xs"
            >
              {badge}
            </Badge>
          ))}
          {hotel.freeCancellation && (
            <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs">
              {t("search.freeCancellation") ?? "Free cancellation"}
            </Badge>
          )}
          <Badge className="bg-blue-50 text-blue-700 border border-blue-200 text-xs">
            More amenities...
          </Badge>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold text-primary">
          {formatPrice(hotel.pricePerNight)}
        </div>
        <Button
          size="sm"
          asChild
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Link href={`/hotel/${hotel.id}`} onClick={handleViewDetails}>
            {t("search.viewDetails") ?? "View details"}
          </Link>
        </Button>
      </div>
    </div>
  );

  const MobileContent = () => (
    <div className="p-2 space-y-2 mx-1">
      <div className="space-y-1">
        <h3 className="font-semibold text-lg text-foreground leading-tight">
          {hotel.name}
        </h3>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" />
          <span>{hotel.city}</span>
          <span className="text-muted-foreground">•</span>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-4 w-4 text-orange-500" />
            <span>
              {hotel.distanceKm}
              {t("search.kmFromCenter") ?? "km from center"}
            </span>
          </div>
        </div>
        {renderStarRating(hotel.stars)}

        <div className="flex items-center gap-1 my-2">
          <div className="bg-primary text-primary-foreground rounded-lg px-2 py-0.5 text-xs font-semibold flex items-center gap-1">
            <Star className="h-3 w-3 fill-current" />
            <span>{hotel.rating}</span>
          </div>
          <span className="text-muted-foreground">
            ({hotel.reviewsCount.toLocaleString()}{" "}
            {t("search.reviews") ?? "reviews"})
          </span>
        </div>
      </div>
      <div className="flex gap-1 overflow-x-auto pb-1">
        {hotel.amenities.hotel.slice(0, 4).map((amenity) => (
          <Badge
            key={amenity}
            className="flex items-center gap-1 bg-orange-50 text-orange-700 border border-orange-200 text-xs"
          >
            {getAmenityIcon(amenity)}
            {amenity}
          </Badge>
        ))}
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div>
          <div className="text-lg font-bold text-primary">
            {formatPrice(hotel.pricePerNight)}
          </div>
        </div>
        <Button
          size="sm"
          asChild
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Link href={`/hotel/${hotel.id}`} onClick={handleViewDetails}>
            {t("search.viewDetails") ?? "View details"}
          </Link>
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <div className="md:hidden">
        <Card className="group overflow-hidden border border-search-result bg-search-result transition-all duration-300 rounded-xl p-0">
          <div className="flex flex-col">
            <div className="relative w-full h-48 overflow-hidden">
              {renderCarousel("w-full h-full overflow-hidden")}
            </div>
            <MobileContent />
          </div>
        </Card>
      </div>

      <div className="hidden md:block">
        <Card className="group overflow-hidden border border-search-result bg-search-result transition-all duration-300 rounded-xl p-0">
          <div className="flex flex-col md:flex-row">
            <div className="relative w-full md:w-2/5 h-48 md:h-52 lg:h-56 overflow-hidden">
              {renderCarousel("w-full h-full overflow-hidden")}
            </div>
            <DesktopContent />
          </div>
        </Card>
      </div>
    </>
  );
}

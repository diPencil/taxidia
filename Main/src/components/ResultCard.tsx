"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Hotel } from "@/lib/stores/searchStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  MapPin,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Spool,
  Shield,
  CreditCard,
} from "lucide-react";

interface ResultCardProps {
  hotel: Hotel;
}

export function ResultCard({ hotel }: ResultCardProps) {
  const [imageError, setImageError] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<number>(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollBy = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const delta = el.clientWidth * (dir === "left" ? -1 : 1);
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency.toUpperCase(),
    }).format(price);
  };

  const getAmenityIcon = (amenity: string) => {
    const iconMap: { [key: string]: any } = {
      wifi: Wifi,
      parking: Car,
      restaurant: Coffee,
      gym: Dumbbell,
      pool: Spool,
      security: Shield,
    };
    return iconMap[amenity.toLowerCase()] || Coffee;
  };

  const renderStars = (stars: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < stars ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <Card className="overflow-hidden transition-shadow">
      <div className="flex flex-col md:flex-row md:items-stretch">
        {/* Image carousel with horizontal scroll */}
        <div className="group relative w-full md:w-72 h-48 md:h-auto md:self-stretch shrink-0">
          {hotel.images && hotel.images.length > 0 && !imageError ? (
            <div
              ref={scrollRef}
              className="w-full h-full overflow-x-auto"
            >
              <div className="h-full flex">
                {hotel.images.slice(0, 6).map((src, idx) => (
                  <div
                    key={idx}
                    className="relative h-48 md:h-full w-72 flex-none"
                  >
                    <Image
                      src={src}
                      alt={hotel.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 288px"
                      loading="lazy"
                      onError={() => setImageError(true)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <span
                className="text-gray-400"
                style={{
                  fontFamily: "var(--e-global-typography-text-font-family)",
                  fontWeight: "var(--e-global-typography-text-font-weight)",
                }}
              >
                No Image
              </span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {hotel.rooms[0]?.freeCancellation && (
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-800"
              >
                Free Cancellation
              </Badge>
            )}
            {hotel.rooms[0]?.payLater && (
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                Pay Later
              </Badge>
            )}
            {hotel.rooms[0]?.bestPrice && (
              <Badge
                variant="secondary"
                className="bg-orange-100 text-orange-800"
              >
                Best Price
              </Badge>
            )}
          </div>

          {/* Favorite */}
          <button
            aria-label="Add to favorites"
            onClick={() => setIsFavorite(!isFavorite)}
            className={`absolute top-2 right-2 w-9 h-9 rounded-full flex items-center justify-center shadow ${
              isFavorite ? "bg-red-500 text-white" : "bg-white text-gray-700"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.514 2.25 9.348 2.25 6.682 4.305 4.5 6.875 4.5c1.602 0 3.108.733 4.125 1.988A5.373 5.373 0 0115.125 4.5c2.57 0 4.625 2.182 4.625 4.848 0 3.166-2.438 6.012-4.739 8.16a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.218l-.022.012-.007.003-.003.002a.75.75 0 01-.704 0l-.003-.002z" />
            </svg>
          </button>

          {/* Hover navigation arrows */}
          {hotel.images && hotel.images.length > 1 && (
            <>
              <button
                aria-label="Prev image"
                onClick={() => scrollBy("left")}
                className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow opacity-0 group-hover:opacity-100 transition"
              >
                ‹
              </button>
              <button
                aria-label="Next image"
                onClick={() => scrollBy("right")}
                className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow opacity-0 group-hover:opacity-100 transition"
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* Hotel Details */}
        <CardContent className="flex-1 p-4 md:p-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 md:gap-0 mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3
                  className="text-2xl md:text-xl font-semibold text-gray-900"
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  {hotel.name}
                </h3>
                <div className="flex">{renderStars(hotel.stars)}</div>
                <span
                  className="text-base md:text-sm text-gray-600"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  {hotel.stars} stars
                </span>
              </div>

              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                <span
                  className="text-base md:text-sm"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  {hotel.address}, {hotel.city}
                </span>
              </div>

              {hotel.poiDistances && hotel.poiDistances.length > 0 && (
                <div className="text-sm text-gray-600 mb-2">
                  {hotel.poiDistances.slice(0, 2).map((p, i) => (
                    <span key={p.name} className="mr-3">
                      {p.name}: {p.distanceKm} km
                    </span>
                  ))}
                </div>
              )}

              {hotel.rating && (
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded text-base md:text-sm font-medium">
                    {hotel.rating}/10
                  </div>
                  <span
                    className="text-base md:text-sm text-gray-600"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    {hotel.reviewCount} reviews
                  </span>
                </div>
              )}

              {/* Amenities */}
              <div className="flex flex-wrap gap-2 mb-4">
                {hotel.amenities.slice(0, 4).map((amenity) => {
                  const Icon = getAmenityIcon(amenity);
                  return (
                    <div
                      key={amenity}
                      className="flex items-center gap-1 text-base md:text-sm text-gray-600"
                    >
                      <Icon className="w-4 h-4" />
                      <span
                        style={{
                          fontFamily:
                            "var(--e-global-typography-text-font-family)",
                          fontWeight:
                            "var(--e-global-typography-text-font-weight)",
                        }}
                      >
                        {amenity}
                      </span>
                    </div>
                  );
                })}
                {hotel.amenities.length > 4 && (
                  <span
                    className="text-base md:text-sm text-gray-500"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    +{hotel.amenities.length - 4} more
                  </span>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="text-left md:text-right md:ml-4">
              <div
                className="text-2xl font-bold text-gray-900"
                style={{
                  fontFamily: "var(--e-global-typography-accent-font-family)",
                  fontWeight: "var(--e-global-typography-accent-font-weight)",
                }}
              >
                {formatPrice(
                  hotel.rooms[0]?.price || 0,
                  hotel.rooms[0]?.currency || "USD"
                )}
              </div>
              <div
                className="text-base md:text-sm text-gray-600"
                style={{
                  fontFamily: "var(--e-global-typography-text-font-family)",
                  fontWeight: "var(--e-global-typography-text-font-weight)",
                }}
              >
                per night
              </div>
              <div
                className="text-sm md:text-xs text-gray-500"
                style={{
                  fontFamily: "var(--e-global-typography-text-font-family)",
                  fontWeight: "var(--e-global-typography-text-font-weight)",
                }}
              >
                + taxes & fees
              </div>
            </div>
          </div>

          {/* Room Selection */}
          {hotel.rooms.length > 1 && (
            <div className="mb-4">
              <h4
                className="text-sm font-medium text-gray-900 mb-2"
                style={{
                  fontFamily: "var(--e-global-typography-accent-font-family)",
                  fontWeight: "var(--e-global-typography-accent-font-weight)",
                }}
              >
                Available Rooms:
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {hotel.rooms.slice(0, 3).map((room, index) => (
                  <div
                    key={room.key}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedRoom === index
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-gray-200"
                    }`}
                    onClick={() => setSelectedRoom(index)}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div
                          className="font-medium text-gray-900"
                          style={{
                            fontFamily:
                              "var(--e-global-typography-accent-font-family)",
                            fontWeight:
                              "var(--e-global-typography-accent-font-weight)",
                          }}
                        >
                          {room.type}
                        </div>
                        <div
                          className="text-sm text-gray-600"
                          style={{
                            fontFamily:
                              "var(--e-global-typography-text-font-family)",
                            fontWeight:
                              "var(--e-global-typography-text-font-weight)",
                          }}
                        >
                          {room.mealPlan}
                        </div>
                        {room.features.length > 0 && (
                          <div
                            className="text-xs text-gray-500 mt-1"
                            style={{
                              fontFamily:
                                "var(--e-global-typography-text-font-family)",
                              fontWeight:
                                "var(--e-global-typography-text-font-weight)",
                            }}
                          >
                            {room.features.slice(0, 2).join(", ")}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div
                          className="font-semibold text-gray-900"
                          style={{
                            fontFamily:
                              "var(--e-global-typography-accent-font-family)",
                            fontWeight:
                              "var(--e-global-typography-accent-font-weight)",
                          }}
                        >
                          {formatPrice(room.price, room.currency)}
                        </div>
                        <div
                          className="text-xs text-gray-500"
                          style={{
                            fontFamily:
                              "var(--e-global-typography-text-font-family)",
                            fontWeight:
                              "var(--e-global-typography-text-font-weight)",
                          }}
                        >
                          per night
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href={`/hotel/${hotel.id}`}
                className="text-indigo-600 font-medium text-base"
                style={{
                  fontFamily: "var(--e-global-typography-accent-font-family)",
                  fontWeight: "var(--e-global-typography-accent-font-weight)",
                }}
              >
                View Details
              </Link>
              <span className="text-gray-300">|</span>
              <button
                className="text-indigo-600 font-medium text-base"
                style={{
                  fontFamily: "var(--e-global-typography-accent-font-family)",
                  fontWeight: "var(--e-global-typography-accent-font-weight)",
                }}
              >
                Save
              </button>
            </div>

            <Link href={`/hotel/${hotel.id}`}>
              <Button
                className="bg-indigo-600"
                style={{
                  fontFamily: "var(--e-global-typography-primary-font-family)",
                  fontWeight: "var(--e-global-typography-primary-font-weight)",
                }}
              >
                Select Room
              </Button>
            </Link>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}

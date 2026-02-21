"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Star, MapPin, Calendar, Users, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock data for favorite hotels
const mockFavoriteHotels = [
  {
    id: 1,
    name: "Grand Hotel Paris",
    location: "Paris, France",
    price: 299,
    rating: 4.8,
    reviews: 1247,
    image: "bg-gradient-to-br from-blue-400 to-purple-600",
    amenities: ["Free WiFi", "Pool", "Spa", "Restaurant"],
    checkIn: "2024-04-15",
    checkOut: "2024-04-18",
    guests: 2,
    rooms: 1,
  },
  {
    id: 2,
    name: "Tokyo Garden Hotel",
    location: "Tokyo, Japan",
    price: 459,
    rating: 4.9,
    reviews: 987,
    image: "bg-gradient-to-br from-green-400 to-blue-600",
    amenities: ["Free WiFi", "Gym", "Concierge", "Room Service"],
    checkIn: "2024-05-20",
    checkOut: "2024-05-25",
    guests: 2,
    rooms: 1,
  },
  {
    id: 3,
    name: "Dubai Marina Resort",
    location: "Dubai, UAE",
    price: 399,
    rating: 4.7,
    reviews: 1634,
    image: "bg-gradient-to-br from-orange-400 to-red-600",
    amenities: ["Free WiFi", "Beach Access", "Spa", "Multiple Restaurants"],
    checkIn: "2024-06-10",
    checkOut: "2024-06-15",
    guests: 2,
    rooms: 1,
  },
];

// Mock data for favorite destinations
const mockFavoriteDestinations = [
  {
    id: 1,
    name: "Santorini, Greece",
    description: "Stunning sunsets and white-washed buildings",
    price: 599,
    rating: 4.9,
    reviews: 2156,
    image: "bg-gradient-to-br from-cyan-400 to-blue-600",
    duration: "7 days",
    highlights: ["Oia Village", "Red Beach", "Wine Tasting"],
  },
  {
    id: 2,
    name: "Bali, Indonesia",
    description: "Tropical paradise with rich culture",
    price: 399,
    rating: 4.8,
    reviews: 3421,
    image: "bg-gradient-to-br from-emerald-400 to-teal-600",
    duration: "10 days",
    highlights: ["Ubud Rice Terraces", "Temples", "Beaches"],
  },
  {
    id: 3,
    name: "Reykjavik, Iceland",
    description: "Land of fire and ice",
    price: 799,
    rating: 4.7,
    reviews: 1892,
    image: "bg-gradient-to-br from-indigo-400 to-purple-600",
    duration: "5 days",
    highlights: ["Northern Lights", "Blue Lagoon", "Golden Circle"],
  },
];

export default function FavoritesPage() {
  const [favoriteHotels, setFavoriteHotels] = useState(mockFavoriteHotels);
  const [favoriteDestinations, setFavoriteDestinations] = useState(
    mockFavoriteDestinations
  );

  const removeHotelFromFavorites = (hotelId: number) => {
    setFavoriteHotels((prev) => prev.filter((hotel) => hotel.id !== hotelId));
  };

  const removeDestinationFromFavorites = (destinationId: number) => {
    setFavoriteDestinations((prev) =>
      prev.filter((dest) => dest.id !== destinationId)
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
          <div className="text-center">
            <h1
              className="text-2xl font-bold"
              style={{
                fontFamily: "var(--e-global-typography-primary-font-family)",
                fontWeight: "var(--e-global-typography-primary-font-weight)",
              }}
            >
              My Favorites
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        <Tabs defaultValue="hotels" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-3">
            <TabsTrigger
              value="hotels"
              style={{
                fontFamily: "var(--e-global-typography-accent-font-family)",
                fontWeight: "var(--e-global-typography-accent-font-weight)",
              }}
            >
              Hotels ({favoriteHotels.length})
            </TabsTrigger>
            <TabsTrigger
              value="destinations"
              style={{
                fontFamily: "var(--e-global-typography-accent-font-family)",
                fontWeight: "var(--e-global-typography-accent-font-weight)",
              }}
            >
              Destinations ({favoriteDestinations.length})
            </TabsTrigger>
          </TabsList>

          {/* Favorite Hotels Tab */}
          <TabsContent value="hotels">
            {favoriteHotels.length > 0 ? (
              <div className="w-full lg:w-[90%] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {favoriteHotels.map((hotel) => (
                    <Card
                      key={hotel.id}
                      className="bg-card rounded-lg shadow-md overflow-hidden transition-shadow border border-border"
                    >
                      <div className={`h-48 ${hotel.image} relative`}>
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="absolute top-3 right-3">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeHotelFromFavorites(hotel.id)}
                            className="h-8 w-8 bg-white/20 hover:bg-white/30 text-white"
                          >
                            <Heart className="h-4 w-4 fill-current" />
                          </Button>
                        </div>
                        <div className="absolute bottom-3 left-3 text-white">
                          <h3
                            className="text-lg font-bold"
                            style={{
                              fontFamily:
                                "var(--e-global-typography-primary-font-family)",
                              fontWeight:
                                "var(--e-global-typography-primary-font-weight)",
                            }}
                          >
                            {hotel.name}
                          </h3>
                          <p
                            className="text-sm flex items-center gap-1"
                            style={{
                              fontFamily:
                                "var(--e-global-typography-text-font-family)",
                              fontWeight:
                                "var(--e-global-typography-text-font-weight)",
                            }}
                          >
                            <MapPin className="h-3 w-3" />
                            {hotel.location}
                          </p>
                        </div>
                      </div>
                      <CardContent className="px-4 pb-2 pt-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span
                              className="text-sm font-medium"
                              style={{
                                fontFamily:
                                  "var(--e-global-typography-text-font-family)",
                                fontWeight:
                                  "var(--e-global-typography-text-font-weight)",
                              }}
                            >
                              {hotel.rating}
                            </span>
                            <span
                              className="text-sm text-muted-foreground"
                              style={{
                                fontFamily:
                                  "var(--e-global-typography-text-font-family)",
                                fontWeight:
                                  "var(--e-global-typography-text-font-weight)",
                              }}
                            >
                              ({hotel.reviews})
                            </span>
                          </div>
                          <span
                            className="text-lg font-bold text-primary"
                            style={{
                              fontFamily:
                                "var(--e-global-typography-accent-font-family)",
                              fontWeight:
                                "var(--e-global-typography-accent-font-weight)",
                            }}
                          >
                            ${hotel.price}
                          </span>
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span
                              style={{
                                fontFamily:
                                  "var(--e-global-typography-text-font-family)",
                                fontWeight:
                                  "var(--e-global-typography-text-font-weight)",
                              }}
                            >
                              {hotel.checkIn} - {hotel.checkOut}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span
                              style={{
                                fontFamily:
                                  "var(--e-global-typography-text-font-family)",
                                fontWeight:
                                  "var(--e-global-typography-text-font-weight)",
                              }}
                            >
                              {hotel.guests} guests, {hotel.rooms} room
                              {hotel.rooms > 1 ? "s" : ""}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-4">
                          {hotel.amenities.slice(0, 3).map((amenity, index) => (
                            <span
                              key={index}
                              className="text-xs bg-muted px-2 py-1 rounded"
                              style={{
                                fontFamily:
                                  "var(--e-global-typography-text-font-family)",
                                fontWeight:
                                  "var(--e-global-typography-text-font-weight)",
                              }}
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>

                        <div className="flex gap-2">
                          <Button asChild className="flex-1">
                            <Link href={`/hotel/${hotel.id}`}>
                              View Details
                            </Link>
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => removeHotelFromFavorites(hotel.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  No favorite hotels yet
                </h3>
                <p
                  className="text-muted-foreground mb-6"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Start exploring hotels and add them to your favorites
                </p>
                <Button asChild>
                  <Link href="/search">Explore Hotels</Link>
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Favorite Destinations Tab */}
          <TabsContent value="destinations">
            {favoriteDestinations.length > 0 ? (
              <div className="w-full lg:w-[90%] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {favoriteDestinations.map((destination) => (
                    <Card
                      key={destination.id}
                      className="bg-card rounded-lg shadow-md overflow-hidden transition-shadow border border-border"
                    >
                      <div className={`h-48 ${destination.image} relative`}>
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="absolute top-3 right-3">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              removeDestinationFromFavorites(destination.id)
                            }
                            className="h-8 w-8 bg-white/20 hover:bg-white/30 text-white"
                          >
                            <Heart className="h-4 w-4 fill-current" />
                          </Button>
                        </div>
                        <div className="absolute bottom-3 left-3 text-white">
                          <h3
                            className="text-lg font-bold"
                            style={{
                              fontFamily:
                                "var(--e-global-typography-primary-font-family)",
                              fontWeight:
                                "var(--e-global-typography-primary-font-weight)",
                            }}
                          >
                            {destination.name}
                          </h3>
                          <p
                            className="text-sm"
                            style={{
                              fontFamily:
                                "var(--e-global-typography-text-font-family)",
                              fontWeight:
                                "var(--e-global-typography-text-font-weight)",
                            }}
                          >
                            {destination.description}
                          </p>
                        </div>
                      </div>
                      <CardContent className="px-4 pb-2 pt-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span
                              className="text-sm font-medium"
                              style={{
                                fontFamily:
                                  "var(--e-global-typography-text-font-family)",
                                fontWeight:
                                  "var(--e-global-typography-text-font-weight)",
                              }}
                            >
                              {destination.rating}
                            </span>
                            <span
                              className="text-sm text-muted-foreground"
                              style={{
                                fontFamily:
                                  "var(--e-global-typography-text-font-family)",
                                fontWeight:
                                  "var(--e-global-typography-text-font-weight)",
                              }}
                            >
                              ({destination.reviews})
                            </span>
                          </div>
                          <span
                            className="text-lg font-bold text-primary"
                            style={{
                              fontFamily:
                                "var(--e-global-typography-accent-font-family)",
                              fontWeight:
                                "var(--e-global-typography-accent-font-weight)",
                            }}
                          >
                            ${destination.price}
                          </span>
                        </div>

                        <p
                          className="text-sm text-muted-foreground mb-3"
                          style={{
                            fontFamily:
                              "var(--e-global-typography-text-font-family)",
                            fontWeight:
                              "var(--e-global-typography-text-font-weight)",
                          }}
                        >
                          {destination.duration} •{" "}
                          {destination.highlights.length} highlights
                        </p>

                        <div className="flex flex-wrap gap-1 mb-4">
                          {destination.highlights
                            .slice(0, 2)
                            .map((highlight, index) => (
                              <span
                                key={index}
                                className="text-xs bg-muted px-2 py-1 rounded"
                                style={{
                                  fontFamily:
                                    "var(--e-global-typography-text-font-family)",
                                  fontWeight:
                                    "var(--e-global-typography-text-font-weight)",
                                }}
                              >
                                {highlight}
                              </span>
                            ))}
                        </div>

                        <div className="flex gap-2">
                          <Button asChild className="flex-1">
                            <Link href={`/destinations/${destination.id}`}>
                              View Details
                            </Link>
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              removeDestinationFromFavorites(destination.id)
                            }
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  No favorite destinations yet
                </h3>
                <p
                  className="text-muted-foreground mb-6"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Discover amazing destinations and add them to your favorites
                </p>
                <Button asChild>
                  <Link href="/destinations">Explore Destinations</Link>
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

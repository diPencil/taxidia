"use client";

import { useDestination } from "@/lib/hooks/useDestinations";
import { usePackages } from "@/lib/hooks/usePackages";
import { PackageCard } from "@/components/PackageCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, MapPin, Star, Camera, Navigation } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

interface DestinationPageProps {
  params: {
    slug: string;
  };
}

export default function DestinationPage({ params }: DestinationPageProps) {
  const { destination, isLoading, error } = useDestination(params.slug);
  const { data: packages } = usePackages({
    destination: destination?.name,
    per_page: 6,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-300 rounded w-1/4"></div>
            <div className="h-96 bg-gray-300 rounded"></div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-300 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 rounded w-full"></div>
              <div className="h-4 bg-gray-300 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !destination) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4 mb-6">
            <Link href="/destinations">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Destinations
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <MapPin className="h-4 w-4" />
              <span>
                {destination.city}, {destination.country}
              </span>
              {destination.meta?.region && (
                <>
                  <span>•</span>
                  <span>{destination.meta.region}</span>
                </>
              )}
            </div>

            <h1 className="text-4xl font-bold text-gray-900 leading-tight">
              {destination.name}
            </h1>

            <p className="text-xl text-gray-600 max-w-4xl">
              {destination.description}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Image Gallery */}
        {destination.gallery && destination.gallery.length > 0 && (
          <Card className="mb-8">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                {destination.gallery.slice(0, 4).map((image, index) => (
                  <div
                    key={index}
                    className={`relative h-48 ${
                      index === 0 ? "md:col-span-2 lg:col-span-2" : ""
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${destination.name} - Image ${index + 1}`}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Highlights */}
            {destination.highlights && destination.highlights.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span>Must-See Highlights</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {destination.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-gray-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Nearby Attractions */}
            {destination.attractions && destination.attractions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Navigation className="h-5 w-5 text-blue-500" />
                    <span>Nearby Attractions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {destination.attractions.map((attraction, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <MapPin className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">
                            {attraction.name}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {attraction.description}
                          </p>
                          {attraction.distance > 0 && (
                            <p className="text-xs text-gray-500 mt-1">
                              {attraction.distance} km away
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Map Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-green-500" />
                  <span>Location Map</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Interactive map coming soon</p>
                    {destination.latitude && destination.longitude && (
                      <p className="text-sm text-gray-500 mt-1">
                        Coordinates: {destination.latitude},{" "}
                        {destination.longitude}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Country</span>
                  <span className="font-medium">{destination.country}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">City</span>
                  <span className="font-medium">{destination.city}</span>
                </div>
                {destination.meta?.region && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Region</span>
                    <span className="font-medium">
                      {destination.meta.region}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Rating</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">4.8</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Available Packages */}
            {packages && packages.data.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Available Packages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {packages.data.slice(0, 3).map((packageData) => (
                    <div
                      key={packageData.id}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <h4 className="font-medium text-gray-900 mb-2">
                        {packageData.name}
                      </h4>
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                        <span>{packageData.duration_days} days</span>
                        <span className="font-semibold text-primary">
                          ${(packageData.price_minor / 100).toFixed(0)}
                        </span>
                      </div>
                      <Link href={`/packages/${packageData.slug}`}>
                        <Button size="sm" className="w-full">
                          View Package
                        </Button>
                      </Link>
                    </div>
                  ))}
                  {packages.data.length > 3 && (
                    <Link
                      href={`/packages?destination=${encodeURIComponent(
                        destination.name
                      )}`}
                    >
                      <Button variant="outline" size="sm" className="w-full">
                        View All Packages
                      </Button>
                    </Link>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { usePackage } from "@/lib/hooks/usePackages";
import { usePackages } from "@/lib/hooks/usePackages";
import { PackageCard } from "@/components/PackageCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Users,
  Check,
  X,
  Star,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PackagePageProps {
  params: {
    slug: string;
  };
}

export default function PackagePage({ params }: PackagePageProps) {
  const { package: packageData, isLoading, error } = usePackage(params.slug);
  const { data: relatedPackages } = usePackages({
    per_page: 3,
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

  if (error || !packageData) {
    notFound();
  }

  const formatPrice = (priceMinor: number, currency: string) => {
    const price = priceMinor / 100;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4 mb-6">
            <Link href="/packages">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Packages
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{packageData.duration_days} days</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>
                  {formatDate(packageData.valid_from)} -{" "}
                  {formatDate(packageData.valid_to)}
                </span>
              </div>
              {packageData.meta?.group_size && (
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>
                    {packageData.meta.group_size.min ===
                    packageData.meta.group_size.max
                      ? `${packageData.meta.group_size.min} people`
                      : `${packageData.meta.group_size.min}-${packageData.meta.group_size.max} people`}
                  </span>
                </div>
              )}
            </div>

            <h1 className="text-4xl font-bold text-gray-900 leading-tight">
              {packageData.name}
            </h1>

            <p className="text-xl text-gray-600 max-w-4xl">
              {packageData.description}
            </p>

            <div className="flex items-center space-x-4">
              <div className="text-3xl font-bold text-primary">
                {formatPrice(packageData.price_minor, packageData.currency)}
              </div>
              <div className="text-sm text-gray-600">per person</div>
              {packageData.meta?.difficulty && (
                <Badge
                  variant={
                    packageData.meta.difficulty === "easy"
                      ? "default"
                      : packageData.meta.difficulty === "moderate"
                      ? "secondary"
                      : "destructive"
                  }
                >
                  {packageData.meta.difficulty.charAt(0).toUpperCase() +
                    packageData.meta.difficulty.slice(1)}{" "}
                  Level
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Inclusions */}
              {packageData.inclusions && packageData.inclusions.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-green-700">
                      <Check className="h-5 w-5" />
                      <span>What's Included</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {packageData.inclusions.map((inclusion, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{inclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Exclusions */}
              {packageData.exclusions && packageData.exclusions.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-red-700">
                      <X className="h-5 w-5" />
                      <span>What's Not Included</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {packageData.exclusions.map((exclusion, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <X className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{exclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Package Details */}
            <Card>
              <CardHeader>
                <CardTitle>Package Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="font-medium text-gray-900">Duration</p>
                      <p className="text-sm text-gray-600">
                        {packageData.duration_days} days
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="font-medium text-gray-900">Valid Period</p>
                      <p className="text-sm text-gray-600">
                        {formatDate(packageData.valid_from)} -{" "}
                        {formatDate(packageData.valid_to)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-purple-500" />
                    <div>
                      <p className="font-medium text-gray-900">Group Size</p>
                      <p className="text-sm text-gray-600">
                        {packageData.meta?.group_size
                          ? packageData.meta.group_size.min ===
                            packageData.meta.group_size.max
                            ? `${packageData.meta.group_size.min} people`
                            : `${packageData.meta.group_size.min}-${packageData.meta.group_size.max} people`
                          : "Not specified"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className="font-medium text-gray-900">Difficulty</p>
                      <p className="text-sm text-gray-600">
                        {packageData.meta?.difficulty
                          ? packageData.meta.difficulty
                              .charAt(0)
                              .toUpperCase() +
                            packageData.meta.difficulty.slice(1)
                          : "Not specified"}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Book This Package</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {formatPrice(packageData.price_minor, packageData.currency)}
                  </div>
                  <div className="text-sm text-gray-600">per person</div>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Duration</span>
                    <span>{packageData.duration_days} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Valid until</span>
                    <span>{formatDate(packageData.valid_to)}</span>
                  </div>
                </div>

                <Button className="w-full" size="lg">
                  Book Now
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  Free cancellation up to 24 hours before travel
                </p>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-gray-600">
                  Have questions about this package? Our travel experts are here
                  to help!
                </p>
                <Button variant="outline" className="w-full">
                  Contact Support
                </Button>
              </CardContent>
            </Card>

            {/* Related Packages */}
            {relatedPackages && relatedPackages.data.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Similar Packages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedPackages.data
                    .filter((pkg) => pkg.id !== packageData.id)
                    .slice(0, 2)
                    .map((pkg) => (
                      <div
                        key={pkg.id}
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <h4 className="font-medium text-gray-900 mb-2 line-clamp-2">
                          {pkg.name}
                        </h4>
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                          <span>{pkg.duration_days} days</span>
                          <span className="font-semibold text-primary">
                            {formatPrice(pkg.price_minor, pkg.currency)}
                          </span>
                        </div>
                        <Link href={`/packages/${pkg.slug}`}>
                          <Button size="sm" className="w-full">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

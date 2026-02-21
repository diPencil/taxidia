import Link from "next/link";
import { Package } from "@/lib/types/content";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Users, Star, Heart } from "lucide-react";

interface PackageCardProps {
  packageData: Package;
}

export function PackageCard({ packageData }: PackageCardProps) {
  const formatPrice = (priceMinor: number, currency: string) => {
    const price = priceMinor / 100;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(price);
  };

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-xl border border-border group">
      {/* Decorative media header (no image field available) */}
      <div className="relative aspect-video w-full bg-linear-to-br from-fuchsia-600 via-purple-600 to-indigo-600">
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-black/20 to-transparent" />
        {/* Top badges and wishlist */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {packageData.meta?.difficulty && (
            <Badge className="bg-linear-to-r from-fuchsia-500 to-indigo-500 text-white shadow-md border-0">
              {packageData.meta.difficulty.charAt(0).toUpperCase() +
                packageData.meta.difficulty.slice(1)}
            </Badge>
          )}
          <Badge
            variant="secondary"
            className="bg-white/90 text-black shadow-sm"
          >
            {packageData.duration_days} days
          </Badge>
        </div>
        <button
          aria-label="Add to wishlist"
          className="absolute top-3 right-3 inline-flex items-center justify-center rounded-full bg-white/90 text-fuchsia-600 hover:bg-white size-9 shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Heart className="w-4 h-4" />
        </button>
        {/* Title on media */}
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <h3 className="text-2xl md:text-xl font-semibold line-clamp-2">
            {packageData.name}
          </h3>
        </div>
      </div>

      <CardHeader className="px-4 py-2">
        <div className="space-y-1">
          <p className="text-muted-foreground text-base md:text-base line-clamp-2">
            {packageData.description}
          </p>
          <div className="flex flex-wrap items-center gap-2.5 text-muted-foreground text-base md:text-sm">
            <div className="inline-flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>
                {new Date(packageData.valid_from).toLocaleDateString()} –{" "}
                {new Date(packageData.valid_to).toLocaleDateString()}
              </span>
            </div>
            {packageData.meta?.group_size && (
              <div className="inline-flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>
                  {packageData.meta.group_size.min ===
                  packageData.meta.group_size.max
                    ? `${packageData.meta.group_size.min} people`
                    : `${packageData.meta.group_size.min}-${packageData.meta.group_size.max} people`}
                </span>
              </div>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-4 pt-0 pb-2">
        {packageData.inclusions && packageData.inclusions.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm md:text-base font-medium text-card-foreground">
              What's Included
            </h4>
            <div className="flex gap-1 overflow-x-auto max-w-full scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              {packageData.inclusions.slice(0, 4).map((inclusion, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="text-xs md:text-[0.8rem]"
                >
                  {inclusion}
                </Badge>
              ))}
              {packageData.inclusions.length > 4 && (
                <Badge variant="outline" className="text-xs md:text-[0.8rem]">
                  +{packageData.inclusions.length - 4} more
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="px-4 pb-3 pt-0">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl md:text-2xl font-bold text-primary">
              {formatPrice(packageData.price_minor, packageData.currency)}
            </span>
          </div>
          <Link
            href={`/packages/${packageData.slug}`}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-center font-medium hover:bg-primary/90 transition-colors"
          >
            View Details
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}

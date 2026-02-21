import Link from "next/link";
import Image from "next/image";
import { Destination } from "@/lib/types/content";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Heart } from "lucide-react";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-xl border border-border group pt-0">
      <div className="relative aspect-video w-full">
        {destination.gallery && destination.gallery.length > 0 ? (
          <Image
            src={destination.gallery[0]}
            alt={destination.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full bg-linear-to-br from-fuchsia-600 via-purple-600 to-indigo-600 flex items-center justify-center">
            <span className="text-white font-semibold text-lg">No Image</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" />

        <div className="absolute bottom-3 left-3 right-3 text-white">
          <h3 className="text-2xl md:text-xl font-bold line-clamp-1">
            {destination.name}
          </h3>
          <p className="text-base md:text-md opacity-90 line-clamp-1">
            {destination.city}, {destination.country}
          </p>
        </div>

        {destination.meta?.region && (
          <div className="absolute top-3 left-3">
            <Badge className="bg-white/90 text-black shadow-sm">
              {destination.meta.region}
            </Badge>
          </div>
        )}

        <button
          aria-label="Add destination to wishlist"
          className="absolute top-3 right-3 inline-flex items-center justify-center rounded-full bg-white/90 text-fuchsia-600 hover:bg-white size-9 shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>

      <CardContent className="px-4 pb-2 pt-2">
        <div className="space-y-2">
          <p className="text-muted-foreground text-base md:text-base line-clamp-2">
            {destination.description}
          </p>

          <div className="flex items-center space-x-3 text-base md:text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{destination.city}</span>
            </div>

            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>4.8</span>
            </div>
          </div>

          {destination.highlights && destination.highlights.length > 0 && (
            <div className="flex gap-1.5 overflow-x-auto max-w-full scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 text-sm">
              {destination.highlights.slice(0, 3).map((highlight, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="text-xs whitespace-nowrap shrink-0"
                >
                  {highlight}
                </Badge>
              ))}
              {destination.highlights.length > 3 && (
                <Badge
                  variant="outline"
                  className="text-xs whitespace-nowrap shrink-0"
                >
                  +{destination.highlights.length - 3} more
                </Badge>
              )}
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="px-4 mt-0 pb-4">
        <Link
          href={`/destinations/${destination.slug}`}
          className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md text-center font-medium hover:bg-primary/90 transition-colors"
        >
          Explore Destination
        </Link>
      </CardFooter>
    </Card>
  );
}

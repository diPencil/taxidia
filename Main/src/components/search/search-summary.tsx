"use client";

import { Calendar, MapPin, Users } from "lucide-react";
import { useApp } from "@/contexts/app-context";

interface SearchSummaryProps {
  type: "hotels";
}

const mockSummary = {
  destination: "London, United Kingdom",
  checkIn: "2025-04-12",
  checkOut: "2025-04-16",
  rooms: 1,
  adults: 2,
  children: 0,
};

export function SearchSummary({ type }: SearchSummaryProps) {
  const { t } = useApp();

  if (type !== "hotels") {
    return null;
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-3 rounded-xl border border-search-form bg-search-form p-3 text-sm text-muted-foreground">
      <div className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-primary" />
        <span>{mockSummary.destination}</span>
      </div>
      <div className="flex items-center gap-2">
        <Calendar className="h-4 w-4 text-primary" />
        <span>
          {formatDate(mockSummary.checkIn)} - {formatDate(mockSummary.checkOut)}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Users className="h-4 w-4 text-primary" />
        <span>
          {mockSummary.rooms}{" "}
          {mockSummary.rooms > 1
            ? t("search.rooms") ?? "rooms"
            : t("search.room") ?? "room"}
          , {mockSummary.adults}{" "}
          {mockSummary.adults > 1
            ? t("search.adults") ?? "adults"
            : t("search.adult") ?? "adult"}
          {mockSummary.children > 0
            ? `, ${mockSummary.children} ${
                mockSummary.children > 1
                  ? t("search.children") ?? "children"
                  : t("search.child") ?? "child"
              }`
            : ""}
        </span>
      </div>
    </div>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import type { HotelCard } from "@/lib/types";

interface RealMapProps {
  hotels: HotelCard[];
  selectedHotelId?: string;
  onMarkerClick?: (hotelId: string) => void;
  center?: { lat: number; lng: number };
  zoom?: number;
  // Legacy props for backward compatibility
  selectedHotel?: HotelCard | null;
  onHotelSelect?: (hotel: HotelCard) => void;
  isMobile?: boolean;
  onClose?: () => void;
}

function MapFallback({
  onClose,
  isMobile,
}: {
  onClose?: () => void;
  isMobile?: boolean;
}) {
  return (
    <div className="h-full w-full bg-muted flex items-center justify-center relative">
      <div className="text-center">Map loading...</div>
    </div>
  );
}

const LeafletMap = dynamic(
  () => import("./leaflet-map").then((mod) => ({ default: mod.LeafletMap })),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full bg-muted flex items-center justify-center">
        <div className="text-muted-foreground">Loading map...</div>
      </div>
    ),
  }
);

export function RealMap(props: RealMapProps) {
  const [hasError, setHasError] = useState(false);
  useEffect(() => {
    setHasError(false);
  }, [props.hotels]);
  if (hasError)
    return <MapFallback onClose={props.onClose} isMobile={props.isMobile} />;

  // Transform props for LeafletMap: handle selectedHotel undefined -> null conversion
  // and map new props (selectedHotelId, onMarkerClick) to legacy props if needed
  let selectedHotel: HotelCard | null = props.selectedHotel ?? null;

  // Map selectedHotelId to selectedHotel if provided
  if (props.selectedHotelId && !selectedHotel) {
    selectedHotel =
      props.hotels.find((h) => h.id === props.selectedHotelId) ?? null;
  }

  const onHotelSelect =
    props.onHotelSelect ??
    (props.onMarkerClick
      ? (hotel: HotelCard) => props.onMarkerClick!(hotel.id)
      : () => {});

  const leafletProps = {
    hotels: props.hotels,
    selectedHotel: selectedHotel,
    onHotelSelect: onHotelSelect,
    isMobile: props.isMobile,
    onClose: props.onClose,
  };

  try {
    return <LeafletMap {...leafletProps} />;
  } catch (e) {
    setHasError(true);
    return <MapFallback onClose={props.onClose} isMobile={props.isMobile} />;
  }
}

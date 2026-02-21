"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  X,
} from "lucide-react";
import { RealMap } from "./real-map";
import type { HotelCard } from "@/lib/types";

interface InteractiveMapPanelProps {
  hotels: HotelCard[];
  selectedHotelId?: string;
  onHotelSelect?: (hotelId: string) => void;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onClose?: () => void;
}

export function InteractiveMapPanel({
  hotels,
  selectedHotelId,
  onHotelSelect,
  isExpanded = false,
  onToggleExpand,
  onClose,
}: InteractiveMapPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [zoomLevel, setZoomLevel] = useState(13);

  // Filter hotels by search query
  const filteredHotels = useMemo(() => {
    if (!searchQuery.trim()) return hotels;
    const query = searchQuery.toLowerCase();
    return hotels.filter((hotel) =>
      hotel.name.toLowerCase().includes(query)
    );
  }, [hotels, searchQuery]);

  // Get hotels with valid coordinates
  const hotelsWithCoordinates = filteredHotels.filter(
    (h) => h.coordinates?.lat && h.coordinates?.lng
  );

  // Calculate map center
  const mapCenter = useMemo(() => {
    if (hotelsWithCoordinates.length === 0) {
      return { lat: 40.7128, lng: -74.006 }; // Default to NYC
    }

    const selectedHotel = selectedHotelId
      ? hotelsWithCoordinates.find((h) => h.id === selectedHotelId)
      : null;

    if (selectedHotel && selectedHotel.coordinates) {
      return {
        lat: selectedHotel.coordinates.lat,
        lng: selectedHotel.coordinates.lng,
      };
    }

    // Average of all coordinates
    const avgLat =
      hotelsWithCoordinates.reduce(
        (sum, h) => sum + (h.coordinates?.lat || 0),
        0
      ) / hotelsWithCoordinates.length;
    const avgLng =
      hotelsWithCoordinates.reduce(
        (sum, h) => sum + (h.coordinates?.lng || 0),
        0
      ) / hotelsWithCoordinates.length;

    return { lat: avgLat, lng: avgLng };
  }, [hotelsWithCoordinates, selectedHotelId]);

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 1, 18));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 1, 8));
  };

  return (
    <div className="h-full flex flex-col bg-background overflow-hidden">
      {/* Header */}
      <div className="p-3 border-b border-border space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {onToggleExpand && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleExpand}
                className="h-7 w-7 p-0"
                title={isExpanded ? "Collapse" : "Expand"}
              >
                {isExpanded ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
              </Button>
            )}
            {onClose && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-7 w-7 p-0 lg:hidden"
                title="Close map"
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative">
        <RealMap
          hotels={hotelsWithCoordinates}
          selectedHotelId={selectedHotelId}
          onMarkerClick={onHotelSelect}
          center={mapCenter}
          zoom={zoomLevel}
        />

        {/* Zoom Controls */}
        <div className="absolute right-3 top-3 flex flex-col gap-1 bg-background rounded-md shadow-md border border-border overflow-hidden">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleZoomIn}
            className="h-8 w-8 p-0 rounded-none hover:bg-accent"
            title="Zoom in"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <div className="h-px bg-border" />
          <Button
            variant="ghost"
            size="sm"
            onClick={handleZoomOut}
            className="h-8 w-8 p-0 rounded-none hover:bg-accent"
            title="Zoom out"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
        </div>

        {/* Zoom level indicator */}
        <div className="absolute bottom-3 right-3 bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-xs text-muted-foreground">
          Zoom: {zoomLevel}
        </div>
      </div>
    </div>
  );
}


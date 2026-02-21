"use client";

import { useEffect, useState } from "react";
import type { HotelCard } from "@/lib/types";
import { Button } from "@/components/ui/button";
import "leaflet/dist/leaflet.css";

interface LeafletMapProps {
  hotels: HotelCard[];
  selectedHotel: HotelCard | null;
  onHotelSelect: (hotel: HotelCard) => void;
  isMobile?: boolean;
  onClose?: () => void;
}

function FitBounds({
  hotels,
  L,
  useMap,
}: {
  hotels: HotelCard[];
  L: any;
  useMap: any;
}) {
  const map = useMap();
  useEffect(() => {
    if (hotels.length > 0 && L) {
      const validHotels = hotels.filter((hotel) => hotel.coordinates);
      if (validHotels.length > 0) {
        const bounds = L.latLngBounds(
          validHotels.map((hotel) => [
            hotel.coordinates!.lat,
            hotel.coordinates!.lng,
          ])
        );
        map.fitBounds(bounds, { padding: [20, 20] });
      }
    }
  }, [hotels, map, L]);
  return null;
}

const createHotelIcon = (isSelected: boolean, L: any) => {
  return L.divIcon({
    html: `
      <div class="hotel-marker ${isSelected ? "selected" : ""}">
        <div class="marker-icon">🏨</div>
      </div>
    `,
    className: "custom-hotel-marker",
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -15],
  });
};

export function LeafletMap({
  hotels,
  selectedHotel,
  onHotelSelect,
  isMobile = false,
  onClose,
}: LeafletMapProps) {
  const [MapComponents, setMapComponents] = useState<any>(null);
  const [mapKey, setMapKey] = useState(0);
  const [mapRef, setMapRef] = useState<any>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [nameQuery, setNameQuery] = useState("");

  useEffect(() => {
    const loadMapComponents = async () => {
      try {
        const [reactLeaflet, L] = await Promise.all([
          import("react-leaflet"),
          import("leaflet"),
        ]);
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
          iconUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
          shadowUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
        });
        setMapComponents({
          MapContainer: reactLeaflet.MapContainer,
          TileLayer: reactLeaflet.TileLayer,
          Marker: reactLeaflet.Marker,
          Popup: reactLeaflet.Popup,
          useMap: reactLeaflet.useMap,
          L,
        });
      } catch (error) {
        console.error("Failed to load map components:", error);
        setLoadError("Failed to load map components. Please refresh the page.");
      }
    };
    loadMapComponents();
  }, []);

  useEffect(() => {
    setMapKey((prev) => prev + 1);
  }, [hotels]);

  const handleZoomIn = () => {
    if (mapRef) mapRef.setZoom(mapRef.getZoom() + 1);
  };
  const handleZoomOut = () => {
    if (mapRef) mapRef.setZoom(mapRef.getZoom() - 1);
  };
  const handleRecenter = () => {
    if (mapRef && hotels.length > 0 && MapComponents?.L) {
      const validHotels = hotels.filter((h) => h.coordinates);
      if (validHotels.length === 0) return;
      const bounds = MapComponents.L.latLngBounds(
        validHotels.map((h) => [h.coordinates!.lat, h.coordinates!.lng])
      );
      mapRef.fitBounds(bounds, { padding: [20, 20] });
    }
  };

  if (loadError) {
    return (
      <div className="h-full w-full bg-muted flex items-center justify-center relative">
        <div className="text-center">
          <div className="text-destructive mb-4">{loadError}</div>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  if (!MapComponents) {
    return (
      <div className="h-full w-full bg-muted flex items-center justify-center">
        <div className="text-muted-foreground">Loading map...</div>
      </div>
    );
  }

  const validHotels = hotels.filter((hotel) => hotel.coordinates);
  const filteredByName = nameQuery
    ? validHotels.filter((h) =>
        h.name.toLowerCase().includes(nameQuery.toLowerCase())
      )
    : validHotels;
  const center =
    validHotels.length > 0
      ? ([validHotels[0].coordinates!.lat, validHotels[0].coordinates!.lng] as [
          number,
          number
        ])
      : ([51.5074, -0.1278] as [number, number]);

  return (
    <div className="h-full w-full relative">
      <style jsx global>{`
        .custom-hotel-marker {
          background: transparent !important;
          border: none !important;
        }
        .hotel-marker {
          position: relative;
          width: 30px;
          height: 30px;
          background: hsl(var(--primary));
          border: 2px solid hsl(var(--background));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .hotel-marker:hover {
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
          border-color: hsl(var(--primary) / 0.8);
        }
        .hotel-marker.selected {
          background: hsl(var(--destructive));
          transform: scale(1.2);
          border-color: hsl(var(--destructive) / 0.8);
        }
        .marker-icon {
          font-size: 16px;
          color: hsl(var(--primary-foreground));
        }
        .leaflet-popup-content-wrapper {
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          background: hsl(var(--card));
          border: 1px solid hsl(var(--border));
        }
        .leaflet-popup-content {
          margin: 12px;
          font-family: inherit;
        }
        .hotel-popup {
          min-width: 200px;
        }
        .hotel-popup h3 {
          margin: 0 0 8px 0;
          font-size: 16px;
          font-weight: 600;
          color: hsl(var(--foreground));
        }
        .hotel-popup p {
          margin: 4px 0;
          font-size: 14px;
          color: hsl(var(--muted-foreground));
        }
      `}</style>

      <MapComponents.MapContainer
        key={mapKey}
        center={center}
        zoom={10}
        style={{ height: "100%", width: "100%" }}
        ref={setMapRef}
        zoomControl={false}
      >
        <MapComponents.TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FitBounds
          hotels={filteredByName}
          L={MapComponents.L}
          useMap={MapComponents.useMap}
        />

        {filteredByName.map((hotel) => (
          <MapComponents.Marker
            key={hotel.id}
            position={[hotel.coordinates!.lat, hotel.coordinates!.lng]}
            icon={createHotelIcon(
              selectedHotel?.id === hotel.id,
              MapComponents.L
            )}
            eventHandlers={{ click: () => onHotelSelect(hotel) }}
          >
            <MapComponents.Popup>
              <div className="hotel-popup">
                <h3>{hotel.name}</h3>
                <p>{hotel.city}</p>
              </div>
            </MapComponents.Popup>
          </MapComponents.Marker>
        ))}
      </MapComponents.MapContainer>

      {/* Search by name overlay */}
      <div className="absolute top-4 left-4 z-[1000]">
        <input
          value={nameQuery}
          onChange={(e) => setNameQuery(e.target.value)}
          placeholder="Search by name"
          className="h-8 w-48 md:w-64 px-3 rounded-md border bg-background/95 border-border text-sm shadow-sm"
        />
      </div>

      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleZoomIn}
          className="h-8 w-8 p-0 bg-background/95 border-border"
        >
          +
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleZoomOut}
          className="h-8 w-8 p-0 bg-background/95 border-border"
        >
          -
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRecenter}
          className="h-8 w-8 p-0 bg-background/95 border-border"
        >
          ⤾
        </Button>
      </div>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Hotel } from "@/lib/stores/searchStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Maximize2, Minimize2, Search, Star } from "lucide-react";

interface MapPanelProps {
  hotels: Hotel[];
  className?: string;
  tokenOverride?: string;
}

export function MapPanel({ hotels, className, tokenOverride }: MapPanelProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const token = (tokenOverride || process.env.NEXT_PUBLIC_MAPBOX_TOKEN) as
    | string
    | undefined;

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapRef.current) return;
    if (!token) return;
    mapboxgl.accessToken = token;

    const center: [number, number] =
      hotels.length > 0 ? [hotels[0].longitude, hotels[0].latitude] : [0, 0];

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center,
      zoom: hotels.length > 0 ? 11 : 1,
    });
    mapRef.current = map;

    map.addControl(
      new mapboxgl.NavigationControl({ visualizePitch: true }),
      "top-right"
    );
    map.addControl(new mapboxgl.FullscreenControl(), "top-right");
    map.addControl(
      new mapboxgl.GeolocateControl({
        positionOptions: { enableHighAccuracy: true },
        trackUserLocation: true,
      }),
      "top-right"
    );

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [hotels, token]);

  // Render markers when hotels change
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return; // remove existing hotel markers
    (map as any)._hotelMarkers?.forEach((m: mapboxgl.Marker) => m.remove());
    (map as any)._hotelMarkers = [];

    const bounds = new mapboxgl.LngLatBounds();
    hotels.forEach((hotel) => {
      const marker = new mapboxgl.Marker({ color: "#4F46E5" })
        .setLngLat([hotel.longitude, hotel.latitude])
        .setPopup(
          new mapboxgl.Popup({ offset: 12 }).setHTML(
            `<div style="min-width:220px">
						<div style="display:flex;gap:8px;align-items:flex-start;">
							${
                hotel.images?.[0]
                  ? `<img src="${hotel.images[0]}" alt="${hotel.name}" style="width:56px;height:56px;object-fit:cover;border-radius:6px;"/>`
                  : ""
              }
							<div style="flex:1;">
								<div style="font-weight:600;color:#111827;font-size:13px;margin-bottom:2px;">${
                  hotel.name
                }</div>
								<div style="display:flex;gap:2px;margin-bottom:2px;">${renderStarsHTML(
                  hotel.stars
                )}</div>
								<div style="display:flex;align-items:center;color:#6B7280;font-size:12px;">
									${hotel.city}
								</div>
							</div>
						</div>
					</div>`
          )
        )
        .addTo(map);
      (map as any)._hotelMarkers.push(marker);
      bounds.extend([hotel.longitude, hotel.latitude]);
    });

    if (hotels.length > 1) {
      map.fitBounds(bounds, { padding: 40, duration: 400 });
    }
  }, [hotels]);

  // Resize on expand/collapse
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.resize();
    const onResize = () => map.resize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [expanded]);

  const handleGeocode = useCallback(async () => {
    if (!query || !mapRef.current || !token) return;
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
      query
    )}.json?access_token=${token}`;
    const res = await fetch(url);
    const data = await res.json();
    const feature = data?.features?.[0];
    if (feature) {
      const [lng, lat] = feature.center;
      mapRef.current.easeTo({ center: [lng, lat], zoom: 12 });
    }
  }, [query, token]);

  return (
    <div
      className={`${
        expanded ? "fixed inset-0 z-50 bg-white" : className || "h-full"
      } rounded-lg overflow-hidden relative`}
    >
      {/* Top controls */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center gap-2">
        <div className="flex-1 max-w-md bg-white/90 backdrop-blur rounded-md shadow p-1 flex items-center gap-2">
          <Search className="w-4 h-4 ml-2 text-gray-500" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter a location"
            className="border-0 focus-visible:ring-0"
          />
          <Button size="sm" onClick={handleGeocode}>
            Go
          </Button>
        </div>
        <Button
          size="icon"
          variant="secondary"
          onClick={() => setExpanded(!expanded)}
          aria-label={expanded ? "Minimize map" : "Expand map"}
        >
          {expanded ? (
            <Minimize2 className="w-4 h-4" />
          ) : (
            <Maximize2 className="w-4 h-4" />
          )}
        </Button>
      </div>

      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
}

function renderStarsHTML(stars: number) {
  return Array.from({ length: 5 }, (_, i) =>
    i < stars
      ? '<span style="color:#F59E0B;">★</span>'
      : '<span style="color:#D1D5DB;">★</span>'
  ).join("");
}

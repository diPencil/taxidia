"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api/client";

interface Ad {
  id: number;
  tier: "banner" | "sidebar" | "popup";
  title: string;
  content: string;
  image_url?: string;
  link_url?: string;
  position: string;
  is_active: boolean;
  display_rules: any;
}

interface AdsBannerProps {
  tier: "banner" | "sidebar" | "popup";
  className?: string;
}

export function AdsBanner({ tier, className = "" }: AdsBannerProps) {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentAdIndex, setCurrentAdIndex] = useState(0);

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const response = await apiClient.get(`/ads?tier=${tier}`);
        setAds(response.data || []);
      } catch (error) {
        console.error("Failed to fetch ads:", error);
      } finally {
        setLoading(false);
      }
    };

    // Only fetch ads if ads are enabled
    if (process.env.NEXT_PUBLIC_ADS_FLAGS === "true") {
      fetchAds();
    } else {
      setLoading(false);
    }
  }, [tier]);

  useEffect(() => {
    if (ads.length > 1) {
      const interval = setInterval(() => {
        setCurrentAdIndex((prev) => (prev + 1) % ads.length);
      }, 5000); // Rotate every 5 seconds

      return () => clearInterval(interval);
    }
  }, [ads.length]);

  if (loading || ads.length === 0) {
    return null;
  }

  const currentAd = ads[currentAdIndex];

  if (!currentAd) {
    return null;
  }

  const handleAdClick = () => {
    if (currentAd.link_url) {
      window.open(currentAd.link_url, "_blank", "noopener,noreferrer");
    }
  };

  const renderBannerAd = () => (
    <div
      className={`bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 rounded-lg cursor-pointer transition-shadow ${className}`}
      onClick={handleAdClick}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">{currentAd.title}</h3>
          <p className="text-sm opacity-90">{currentAd.content}</p>
        </div>
        {currentAd.image_url && (
          <img
            src={currentAd.image_url}
            alt={currentAd.title}
            className="w-16 h-16 object-cover rounded"
          />
        )}
      </div>
    </div>
  );

  const renderSidebarAd = () => (
    <div
      className={`bg-white border border-gray-200 rounded-lg p-4 shadow-sm cursor-pointer transition-shadow ${className}`}
      onClick={handleAdClick}
    >
      {currentAd.image_url && (
        <img
          src={currentAd.image_url}
          alt={currentAd.title}
          className="w-full h-32 object-cover rounded mb-3"
        />
      )}
      <h4 className="font-semibold text-gray-900 mb-2">{currentAd.title}</h4>
      <p className="text-sm text-gray-600">{currentAd.content}</p>
    </div>
  );

  const renderPopupAd = () => (
    <div
      className={`fixed bottom-4 right-4 bg-white border border-gray-200 rounded-lg shadow-lg p-4 max-w-sm cursor-pointer transition-shadow z-50 ${className}`}
      onClick={handleAdClick}
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-semibold text-gray-900">{currentAd.title}</h4>
        <button
          className="text-gray-400"
          onClick={(e) => {
            e.stopPropagation();
            setAds([]); // Hide popup
          }}
        >
          ×
        </button>
      </div>
      {currentAd.image_url && (
        <img
          src={currentAd.image_url}
          alt={currentAd.title}
          className="w-full h-24 object-cover rounded mb-2"
        />
      )}
      <p className="text-sm text-gray-600">{currentAd.content}</p>
    </div>
  );

  switch (tier) {
    case "banner":
      return renderBannerAd();
    case "sidebar":
      return renderSidebarAd();
    case "popup":
      return renderPopupAd();
    default:
      return null;
  }
}

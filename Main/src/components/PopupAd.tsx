"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { popupAds } from "@/lib/data/ads";
import { Button } from "@/components/ui/button";

export function PopupAd() {
  const ad = popupAds[0];
  const [visible, setVisible] = useState(Boolean(ad));
  if (!ad || !visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[60] max-w-sm w-[92vw] sm:w-80 bg-card border border-border rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 hover:cursor-pointer hover:scale-101">
      <div className="flex items-start gap-3">
        {ad.imageUrl ? (
          <div className="relative w-32 h-32 shrink-0 rounded-md overflow-hidden">
            <Image
              src={ad.imageUrl}
              alt={ad.title}
              fill
              className="object-cover"
            />
          </div>
        ) : null}
        <div className="min-w-0 p-3">
          <div
            className="font-semibold truncate"
            style={{
              fontFamily: "var(--e-global-typography-primary-font-family)",
              fontWeight: "var(--e-global-typography-primary-font-weight)",
            }}
          >
            {ad.title}
          </div>
          {ad.content ? (
            <p
              className="text-sm text-muted-foreground line-clamp-3"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              {ad.content}
            </p>
          ) : null}
          {ad.linkUrl ? (
            <Link
              href={ad.linkUrl}
              target="_blank"
              className="inline-block mt-2"
            >
              <Button size="sm" className="h-8">
                Learn more
              </Button>
            </Link>
          ) : null}
        </div>
        <button
          aria-label="Close"
          className="text-muted-foreground hover:text-foreground ml-auto mr-3 mt-3"
          onClick={() => setVisible(false)}
        >
          ×
        </button>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface AdBannerProps {
  imageUrl: string;
  linkUrl: string;
  altText?: string;
  className?: string;
  imageClassName?: string;
}

export function AdBanner({
  imageUrl,
  linkUrl,
  altText = "Advertisement",
  className,
  imageClassName,
}: AdBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return isVisible ? (
    <div className={cn("top-0 w-full bg-gradient-to-r from-primary/5 via-background to-primary/5 border-b border-border/50 backdrop-blur-sm overflow-hidden", className)}>
      <div className="relative min-h-10 md:min-h-12 w-full">
        <Link
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full h-full group"
        >
          <div className="w-full h-full container mx-auto px-4 flex items-center justify-center">
            <div className="w-full h-full max-w-7xl flex items-center justify-center">
              <Image
                src={imageUrl}
                alt={altText}
                fill
                className={cn("object-contain transition-all duration-300 group-hover:scale-101 object-center w-full h-full", imageClassName)}
                priority
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </Link>
      </div>
    </div>
  ) : null;
}

"use client";

import type React from "react";
import { AppProvider, useApp } from "@/contexts/app-context";
import { FavoritesProvider } from "@/contexts/favorites-context";
import { SearchProvider } from "@/contexts/search-context";

interface AppShellProps {
  children: React.ReactNode;
}

function AppShellContent({ children }: AppShellProps) {
  const { t } = useApp();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Skip to content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-taxidia-red text-white px-4 py-2 rounded-md"
      >
        {t("appShell.skipToContent")}
      </a>

      <main id="main-content" className="flex-1">
        {children}
      </main>
    </div>
  );
}

export function AppShell({ children }: AppShellProps) {
  return (
    <AppProvider>
      <FavoritesProvider>
        <SearchProvider>
          <AppShellContent>{children}</AppShellContent>
        </SearchProvider>
      </FavoritesProvider>
    </AppProvider>
  );
}

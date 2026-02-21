"use client";

import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { SearchPageContent } from "@/components/search/search-page-content";

export default function SearchPage() {
  return (
    <AppShell>
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <SearchPageContent />
      </Suspense>
    </AppShell>
  );
}

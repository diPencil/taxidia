"use client";

import { Suspense } from "react";
import { SuccessPageContent } from "@/components/success/success-page-content";

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <SuccessPageContent />
    </Suspense>
  );
}
"use client"

import { Suspense } from "react"
import { ConfirmationPageContent } from "@/components/confirmation/confirmation-page-content"

export default function BookingConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ConfirmationPageContent />
    </Suspense>
  )
}
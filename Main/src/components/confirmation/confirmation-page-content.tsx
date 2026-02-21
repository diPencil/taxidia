"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { getBooking, type BookingData } from "@/lib/payment"
import { Button } from "@/components/ui/button"

export function ConfirmationPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState<BookingData | null>(null)
  const ref = searchParams.get("ref")

  useEffect(() => {
    if (!ref) { router.push("/search"); return }
    const timer = setTimeout(() => { setBooking(getBooking(ref!)); setLoading(false) }, 500)
    return () => clearTimeout(timer)
  }, [ref, router])

  if (loading) return <div className="min-h-screen bg-background" />
  if (!booking) {
    return (
      <div className="min-h-screen bg-background p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Booking Not Found</h1>
        <Button onClick={() => router.push("/search")}>Back to Search</Button>
      </div>
    )
  }
  return (
    <div className="min-h-screen bg-background p-8">
      <h1 className="text-2xl font-bold mb-4">Booking Confirmed</h1>
      <div className="text-sm text-muted-foreground">Ref: {booking.ref}</div>
    </div>
  )
}



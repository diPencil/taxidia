"use client"

import Image from "next/image"

import { useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { useHotelDetails } from "@/lib/hooks/useSearch"

export default function OrderPage() {
  const router = useRouter()
  const sp = useSearchParams()
  const hotelId = sp.get("id") || ""
  const roomId = sp.get("room") || ""

  const { data: hotel, isLoading } = useHotelDetails(hotelId || "h1")
  const selectedRoom = useMemo(
    () => hotel?.rooms?.find((r: any) => r.key === roomId || r.id === roomId),
    [hotel?.rooms, roomId]
  )

  const [guest, setGuest] = useState({ name: "", email: "", phone: "" })
  const [arrivalTime, setArrivalTime] = useState("")
  const [notes, setNotes] = useState("")
  const [payment, setPayment] = useState<"link" | "balance">("link")
  const [acceptTerms, setAcceptTerms] = useState(false)

  const nights = 2
  const roomPrice = selectedRoom?.price || hotel?.pricePerNight || 0
  const currency = selectedRoom?.currency || hotel?.currency || "USD"
  const subtotal = roomPrice * nights
  const taxes = subtotal * 0.12
  const total = subtotal + taxes

  const canSubmit =
    guest.name.trim().length > 2 &&
    guest.email.trim().length > 3 &&
    guest.phone.trim().length > 3 &&
    acceptTerms

  const submit = () => {
    if (!hotel || !canSubmit) return
    router.push(
      `/order/success?id=${hotel.id}&type=hotel&currency=${currency}${
        roomId ? `&room=${roomId}` : ""
      }`
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
          <p className="text-sm text-muted-foreground">Loading booking details…</p>
        </div>
      </div>
    )
  }

  if (!hotel) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center space-y-4">
            <h2 className="text-xl font-semibold">Hotel not found</h2>
            <p className="text-muted-foreground">
              We couldn't locate that property. Please start a new search.
            </p>
            <Button onClick={() => router.push("/search")}>Back to search</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Secure checkout</span>
          <span>•</span>
          <span>Free cancellation on most stays</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <Card className="overflow-hidden">
              {hotel.images?.[0] && (
                <div className="relative h-48 w-full">
                  <Image
                    src={hotel.images[0]}
                    alt={hotel.name}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    priority
                  />
                </div>
              )}
              <CardContent className="space-y-4 pt-6">
                <div>
                  <h1 className="text-xl font-semibold text-foreground">
                    {hotel.name}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {hotel.city} • {hotel.stars}★ • {hotel.rating || "No rating"}
                  </p>
                </div>

                {selectedRoom ? (
                  <div className="rounded-lg border bg-background p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium text-foreground">
                          {selectedRoom.type || selectedRoom.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {selectedRoom.mealPlan || "Room only"}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Per night</p>
                        <p className="text-lg font-semibold text-foreground">
                          {roomPrice.toFixed(2)} {currency}
                        </p>
                      </div>
                    </div>
                    <Separator className="my-3" />
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                      {selectedRoom.bedType && (
                        <span className="rounded-md bg-muted px-2 py-1">
                          Bed • {selectedRoom.bedType}
                        </span>
                      )}
                      {selectedRoom.maxOccupancy && (
                        <span className="rounded-md bg-muted px-2 py-1">
                          Sleeps {selectedRoom.maxOccupancy}
                        </span>
                      )}
                      {selectedRoom.features?.slice(0, 3).map((feature: string) => (
                        <span key={feature} className="rounded-md bg-muted px-2 py-1">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg border bg-background p-4 text-sm text-muted-foreground">
                    No room was pre-selected. Your booking will use the default room price.
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Traveller details</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <Input
                  placeholder="Full name"
                  value={guest.name}
                  onChange={(e) => setGuest({ ...guest, name: e.target.value })}
                />
                <Input
                  placeholder="Email address"
                  value={guest.email}
                  onChange={(e) => setGuest({ ...guest, email: e.target.value })}
                />
                <Input
                  placeholder="Phone number"
                  value={guest.phone}
                  onChange={(e) => setGuest({ ...guest, phone: e.target.value })}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Stay preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Input
                    placeholder="Estimated arrival time"
                    value={arrivalTime}
                    onChange={(e) => setArrivalTime(e.target.value)}
                  />
                  <Input
                    placeholder="Number of nights"
                    value={`${nights}`}
                    readOnly
                  />
                  <Input
                    placeholder="Payment method"
                    value={payment === "link" ? "Pay by link" : "Balance"}
                    readOnly
                  />
                </div>
                <Textarea
                  placeholder="Special requests (optional)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[120px]"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment preference</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex flex-col gap-2 md:flex-row">
                  <Button
                    type="button"
                    variant={payment === "link" ? "default" : "outline"}
                    className="flex-1"
                    onClick={() => setPayment("link")}
                  >
                    Pay by secure link
                  </Button>
                  <Button
                    type="button"
                    variant={payment === "balance" ? "default" : "outline"}
                    className="flex-1"
                    onClick={() => setPayment("balance")}
                  >
                    Deduct from balance
                  </Button>
                </div>
                <div className="flex items-start gap-3 pt-2">
                  <Checkbox
                    id="terms"
                    checked={acceptTerms}
                    onCheckedChange={(checked) => setAcceptTerms(!!checked)}
                  />
                  <label htmlFor="terms" className="text-xs text-muted-foreground">
                    I confirm the guests' details are correct and agree to receive booking updates at the contact details provided.
                  </label>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Price summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span>{selectedRoom ? selectedRoom.type || "Room" : "Room"}</span>
                  <span>
                    {roomPrice.toFixed(2)} {currency}
                  </span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Nights</span>
                  <span>× {nights}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>
                    {subtotal.toFixed(2)} {currency}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Taxes & fees</span>
                  <span>
                    {taxes.toFixed(2)} {currency}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between text-base font-semibold text-foreground">
                  <span>Total due today</span>
                  <span>
                    {total.toFixed(2)} {currency}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Pay now to secure your stay. Free cancellation available depending on property policy.
                </p>
                <Button
                  className="w-full"
                  size="lg"
                  disabled={!canSubmit}
                  onClick={submit}
                >
                  Confirm & pay
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-2 text-xs text-muted-foreground">
                <p className="font-medium text-foreground">Need help?</p>
                <p>
                  Our support team is available 24/7 for changes, cancellations, or special arrangements.
                </p>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => router.push("/support")}
                >
                  Contact support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { HotelCard } from "@/lib/types";
import { mockHotels } from "@/lib/hotel-data";
import {
  buildOfferLink,
  generateOfferRef,
  persistLastOffer,
  persistVoucher,
} from "@/lib/offer";
import {
  CalendarRange,
  CheckCircle2,
  Link as LinkIcon,
  MapPin,
  Printer,
  Users,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function SuccessPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [offerUrl, setOfferUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const type = (searchParams.get("type") as "hotel") || "hotel";
  const id = searchParams.get("id");
  const currency = searchParams.get("currency") || "USD";
  const lang = searchParams.get("lang") || "en";
  const initialRef = searchParams.get("ref");
  const [reference, setReference] = useState<string | null>(initialRef);

  const item: HotelCard | null = mockHotels.find((h) => h.id === id) || null;

  useEffect(() => {
    if (!id || !item) {
      router.push("/search");
      return;
    }
    let currentRef = reference;
    if (!currentRef) {
      currentRef = generateOfferRef();
      setReference(currentRef);
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.set("ref", currentRef);
      window.history.replaceState({}, "", newUrl.toString());
    }
    const params = {
      checkIn: "2024-03-15",
      checkOut: "2024-03-18",
      rooms: "2",
      adults: "2",
      hotelId: id || "",
    };
    const url = buildOfferLink({
      ref: currentRef,
      type,
      currency,
      lang,
      params,
    });
    setOfferUrl(url);
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 48);
    persistLastOffer({
      ref: currentRef,
      url,
      expiresAt: expiresAt.toISOString(),
      hotelId: id || undefined,
    });

    // Also save as a voucher for the selections page
    if (item) {
      persistVoucher({
        ref: currentRef,
        url,
        hotelId: id!,
        hotelName: item.name,
        city: item.city,
        checkIn: "2024-03-15",
        checkOut: "2024-03-18",
        currency,
        totalPrice: item.pricePerNight * 2,
        createdAt: new Date().toISOString(),
        expiresAt: expiresAt.toISOString(),
        status: "active",
      });
    }

    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, [type, id, item, reference, currency, lang, router]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(offerUrl);
      setCopied(true);
    } catch {}
  };

  if (!item || !reference) {
    return (
      <div className="min-h-screen bg-background p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Invalid request</h1>
        <p className="text-muted-foreground mb-6">Unable to create offer.</p>
        <Button onClick={() => router.push("/search")}>Back to search</Button>
      </div>
    );
  }

  const confirmedHotel = item;
  const confirmedReference = reference;

  const downloadVoucher = () => {
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(
      `<!doctype html><html><head><title>Voucher</title></head><body>`
    );
    win.document.write(`<h2>Booking Voucher</h2>`);
    win.document.write(
      `<p><strong>Reference:</strong> ${confirmedReference}</p>`
    );
    win.document.write(`<p><strong>Hotel:</strong> ${confirmedHotel.name}</p>`);
    win.document.write(`<p><strong>City:</strong> ${confirmedHotel.city}</p>`);
    win.document.write(
      `<p><strong>Dates:</strong> 2024-03-15 → 2024-03-18</p>`
    );
    win.document.write(
      `<p><strong>Rooms/Guests:</strong> 2 rooms • 2 adults</p>`
    );
    win.document.write(`</body></html>`);
    win.document.close();
    win.focus();
    win.print();
  };

  const stayDates = "2024-03-15 → 2024-03-18";

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-background to-primary/5 py-10 px-4 md:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <Card className="relative overflow-hidden border-0 bg-background shadow-lg">
          <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary via-indigo-400 to-primary" />
          <CardContent className="pt-10 pb-6 px-6 md:px-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="rounded-full bg-emerald-500/10 p-3 text-emerald-500">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wide text-muted-foreground">
                    Booking confirmation
                  </p>
                  <h1 className="text-2xl md:text-3xl font-semibold text-foreground">
                    You're all set! Enjoy your stay at {confirmedHotel.name}
                  </h1>
                  <p className="text-sm text-muted-foreground mt-2">
                    We’ve emailed a receipt and confirmation to your inbox. Keep
                    this page handy if you need to share or print your details.
                  </p>
                </div>
              </div>
              <div className="rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground">
                <div className="font-semibold text-foreground">Reference</div>
                <div className="font-mono text-xs md:text-sm">
                  {confirmedReference}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your stay</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <div className="rounded-md bg-primary/10 p-2 text-primary">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Hotel</div>
                      <div className="text-muted-foreground">
                        {confirmedHotel.name}
                      </div>
                      <div className="text-muted-foreground text-xs">
                        {confirmedHotel.city}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="rounded-md bg-primary/10 p-2 text-primary">
                      <CalendarRange className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Dates</div>
                      <div className="text-muted-foreground">{stayDates}</div>
                      <div className="text-muted-foreground text-xs">
                        2 rooms • 2 adults
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="rounded-md bg-primary/10 p-2 text-primary">
                      <Users className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Guests</div>
                      <div className="text-muted-foreground">
                        Lead guest: You
                      </div>
                      <div className="text-muted-foreground text-xs">
                        Flexible check-in
                      </div>
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" onClick={downloadVoucher}>
                    <Printer className="mr-2 h-4 w-4" /> Print voucher
                  </Button>
                  <Button variant="outline" size="sm" onClick={copyLink}>
                    <LinkIcon className="mr-2 h-4 w-4" />
                    {copied ? "Copied" : "Copy public link"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push("/search")}
                  >
                    Explore more stays
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Share with your travel companions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p className="text-muted-foreground">
                  Send this secure link to friends or colleagues so they can
                  view the booking details and make changes if needed.
                </p>
                <div className="rounded-lg border bg-muted/50 p-4">
                  <div className="text-xs font-mono break-all text-muted-foreground">
                    {offerUrl}
                  </div>
                  <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                    <Button
                      className="sm:flex-1"
                      variant="outline"
                      onClick={copyLink}
                    >
                      <LinkIcon className="mr-2 h-4 w-4" />{" "}
                      {copied ? "Copied" : "Copy link"}
                    </Button>
                    <Button className="sm:flex-1" asChild>
                      <a
                        href={offerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open public page
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Need anything else?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  Our travel concierge can help with airport transfers, room
                  upgrades, or special surprises.
                </p>
                <div className="flex flex-col gap-2">
                  <Button
                    variant="outline"
                    onClick={() => router.push("/support")}
                  >
                    Contact support
                  </Button>
                  <Button variant="ghost" onClick={() => router.push("/trips")}>
                    View bookings dashboard
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Manage your booking</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  Keep your reference code handy when you speak with the
                  property or our team.
                </p>
                <Button variant="outline" onClick={downloadVoucher}>
                  Download PDF voucher
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

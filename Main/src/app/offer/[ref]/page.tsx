"use client";

import { useState, useEffect, Suspense, useMemo } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getLastOffer } from "@/lib/offer";
import { useHotelDetails } from "@/lib/hooks/useSearch";
import {
  ArrowLeft,
  CalendarRange,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Share2,
  Star,
  Users,
} from "lucide-react";
import Link from "next/link";

function OfferPageContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const ref = params.ref as string;
  const type = searchParams.get("type") || "hotel";
  const currency = searchParams.get("currency") || "USD";
  const lang = searchParams.get("lang") || "en";
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const rooms = searchParams.get("rooms") || "1";
  const adults = searchParams.get("adults") || "2";

  // Get hotel ID from URL params (prioritize URL over localStorage)
  const hotelIdFromUrl = searchParams.get("hotelId");
  const [offer, setOffer] = useState<any>(null);
  const [hotelId, setHotelId] = useState<string | null>(null);
  const [shareLink, setShareLink] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Try to get offer from localStorage as fallback
    const lastOffer = getLastOffer();
    if (lastOffer && lastOffer.ref === ref) {
      setOffer(lastOffer);
    }
    
    // Use hotelId from URL first, then from localStorage
    const id = hotelIdFromUrl || lastOffer?.hotelId || null;
    setHotelId(id);
  }, [ref, hotelIdFromUrl]);

  useEffect(() => {
    if (offer?.url) {
      setShareLink(offer.url);
    } else if (typeof window !== "undefined") {
      setShareLink(window.location.href);
    }
  }, [offer]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  // Fetch hotel details using the hook (has fallback to mock data)
  // The hook handles enabled state internally
  const { data: hotel, isLoading } = useHotelDetails(hotelId || "");

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency.toUpperCase(),
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const copyLink = async () => {
    if (!shareLink) return;
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
    } catch {}
  };

  const roomsCount = useMemo(() => Math.max(parseInt(rooms, 10) || 1, 1), [rooms]);
  const adultsCount = useMemo(() => Math.max(parseInt(adults, 10) || 1, 1), [adults]);
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 2;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 2;
  }, [checkIn, checkOut]);

  const defaultCurrency = currency;
  const baseNightlyRate = offer?.totalPrice
    ? offer.totalPrice / Math.max(nights, 1)
    : 0;

  const expiresLabel = offer?.expiresAt
    ? new Date(offer.expiresAt).toLocaleString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  const displayLink = shareLink || (typeof window !== "undefined" ? window.location.href : "");

  if (isLoading || !hotelId) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading offer details...</p>
        </div>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen bg-background p-6 md:p-8">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="flex items-center gap-4 mb-6">
            <Link href="/search">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Search
              </Button>
            </Link>
          </div>
          <Card>
            <CardContent className="p-6 text-center">
              <h2 className="text-xl font-semibold mb-2">Offer Not Found</h2>
              <p className="text-muted-foreground mb-4">
                The offer you're looking for doesn't exist or has expired.
              </p>
              <Link href="/search">
                <Button>Browse Hotels</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const confirmedHotel = hotel as NonNullable<typeof hotel>;
  const currencyToUse = confirmedHotel.currency || defaultCurrency;
  const nightlyRate = confirmedHotel.pricePerNight || baseNightlyRate || 0;
  const totalPriceFormatted = formatPrice(nightlyRate * roomsCount * nights, currencyToUse);
  const nightlyPriceFormatted = formatPrice(nightlyRate, currencyToUse);
  const stayDescription = `${roomsCount} room${roomsCount > 1 ? "s" : ""} • ${adultsCount} adult${
    adultsCount > 1 ? "s" : ""
  }`;

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-background to-indigo-50 py-10 px-4 md:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <Button
            variant="ghost"
            size="sm"
            className="mb-4"
            onClick={() => router.push("/search")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to search
          </Button>
        </div>

        <Card className="border-0 bg-background shadow-lg">
          <CardContent className="pt-8 pb-6 px-6 md:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wide text-muted-foreground">
                    Exclusive offer
                  </p>
                  <h1 className="text-2xl md:text-3xl font-semibold text-foreground">
                    Preview and share this stay at {confirmedHotel.name}
                  </h1>
                  <p className="text-sm text-muted-foreground mt-2">
                    Keep this page handy to manage your booking or forward it to fellow travellers. The link below shows the same offer you received.
                  </p>
                </div>
              </div>
              <div className="rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground min-w-[200px]">
                <div className="font-semibold text-foreground">Offer reference</div>
                <div className="font-mono text-xs md:text-sm">{ref}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Stay overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      {confirmedHotel.name}
                    </h2>
                    <p className="text-muted-foreground text-sm flex items-center gap-2 mt-1">
                      <MapPin className="h-4 w-4" /> {confirmedHotel.city}
                    </p>
                    <div className="mt-2 flex items-center gap-1">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < confirmedHotel.stars
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground">
                        {confirmedHotel.stars} stars
                      </span>
                    </div>
                  </div>
                  <div className="rounded-md border bg-muted/60 px-4 py-3 text-right">
                    <div className="text-xs text-muted-foreground">Total for {nights} night{nights > 1 ? "s" : ""}</div>
                    <div className="text-lg font-semibold text-foreground">
                      {totalPriceFormatted}
                    </div>
                    <div className="text-xs text-muted-foreground">({nightlyPriceFormatted}/night)</div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <CalendarRange className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-xs text-muted-foreground">Stay dates</div>
                      <div className="font-medium text-foreground">
                        {formatDate(checkIn)} — {formatDate(checkOut)}
                      </div>
                      <div className="text-xs text-muted-foreground">{nights} night{nights > 1 ? "s" : ""}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-xs text-muted-foreground">Guests</div>
                      <div className="font-medium text-foreground">{stayDescription}</div>
                      <div className="text-xs text-muted-foreground">Primary guest may need ID at check-in</div>
                    </div>
                  </div>
                </div>

                {confirmedHotel.badges && confirmedHotel.badges.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {confirmedHotel.badges.map((badge, index) => (
                      <Badge key={index} variant="secondary">
                        {badge}
                      </Badge>
                    ))}
                  </div>
                )}

                <Separator />

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Link href={`/hotel/${confirmedHotel.id}`} className="sm:flex-1">
                    <Button className="w-full">View hotel details</Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="sm:flex-1"
                    onClick={() => router.push("/search")}
                  >
                    Browse other stays
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Share this offer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p className="text-muted-foreground">
                  Send the link below to friends or colleagues. Anyone with the link can view the same offer details you see here.
                </p>
                <div className="rounded-lg border bg-muted/50 p-4 space-y-3">
                  <div className="text-xs font-mono break-all text-muted-foreground">
                    {displayLink || "Preparing public link…"}
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button
                      variant="outline"
                      className="sm:flex-1"
                      onClick={copyLink}
                      disabled={!displayLink}
                    >
                      <Share2 className="mr-2 h-4 w-4" /> {copied ? "Link copied" : "Copy link"}
                    </Button>
                    <Button
                      className="sm:flex-1"
                      asChild
                      disabled={!displayLink}
                    >
                      <a href={displayLink || "#"} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" /> Open public page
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
                <CardTitle>Offer status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  Reference <span className="font-medium text-foreground">{ref}</span>
                </p>
                {expiresLabel ? (
                  <div className="flex items-start gap-3 rounded-md border border-primary/20 bg-primary/10 px-3 py-3 text-primary">
                    <Clock className="h-4 w-4 mt-0.5" />
                    <div>
                      <div className="font-medium text-primary">Link expires</div>
                      <div className="text-xs uppercase tracking-wide">{expiresLabel}</div>
                    </div>
                  </div>
                ) : (
                  <p>This link does not have an expiry time.</p>
                )}
                <p>
                  Need to update guest names or travel dates later? Keep this link bookmarked for quick reference.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Need a hand?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>Our travel concierge can help arrange airport transfers, upgrades, or special requests for your stay.</p>
                <div className="flex flex-col gap-2">
                  <Button variant="outline" onClick={() => router.push("/support")}>
                    Contact support
                  </Button>
                  <Button variant="ghost" onClick={() => router.push("/trips")}>View bookings dashboard</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OfferPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      }
    >
      <OfferPageContent />
    </Suspense>
  );
}

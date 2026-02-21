"use client";

import { useMemo, useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RealMap } from "@/components/search/real-map";
import { useRouter } from "next/navigation";
import type { HotelCard } from "@/lib/types";
import {
  getAllVouchers,
  updateVoucherStatus,
  deleteVoucher,
  type Voucher,
} from "@/lib/offer";
import { mockHotels } from "@/lib/hotel-data";
import {
  CalendarRange,
  Clock,
  MapPin,
  Share2,
  Trash2,
  Upload,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function SelectionsPage() {
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [selectedRef, setSelectedRef] = useState<string | null>(null);
  const [showMapMobile, setShowMapMobile] = useState(false);
  const [copied, setCopied] = useState(false);

  // Load vouchers on mount
  useEffect(() => {
    const loadedVouchers = getAllVouchers();
    setVouchers(loadedVouchers);
    if (loadedVouchers.length > 0 && !selectedRef) {
      setSelectedRef(loadedVouchers[0].ref);
    }
  }, [selectedRef]);

  const filteredVouchers = useMemo(() => {
    const now = new Date();
    return vouchers.filter((v) => {
      if (filter === "active") {
        return v.status === "active" && new Date(v.expiresAt) > now;
      }
      if (filter === "inactive") {
        return (
          v.status === "inactive" ||
          v.status === "expired" ||
          new Date(v.expiresAt) <= now
        );
      }
      return true;
    });
  }, [vouchers, filter]);

  const selected = useMemo(
    () => filteredVouchers.find((v) => v.ref === selectedRef),
    [filteredVouchers, selectedRef]
  );

  const hotel: HotelCard | null = useMemo(() => {
    if (!selected) return null;
    const h = mockHotels.find((m) => m.id === selected.hotelId);
    if (h) return h as HotelCard;
    // fallback from voucher data
    return {
      id: selected.hotelId,
      name: selected.hotelName || "Hotel",
      city: selected.city || "Unknown",
      rating: 4.5,
      reviewsCount: 200,
      stars: 4,
      distanceKm: 1.2,
      isNearMetro: true,
      amenities: { hotel: [], room: [] },
      pricePerNight: selected.totalPrice || 0,
      currency: selected.currency,
      badges: [],
      images: [],
      favorite: false,
      propertyType: "Hotel",
      meals: "breakfast",
      freeCancellation: true,
      paymentType: "both",
      coordinates: undefined,
    } as HotelCard;
  }, [selected]);

  const handleToggleStatus = (ref: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    if (updateVoucherStatus(ref, newStatus as any)) {
      setVouchers(getAllVouchers());
    }
  };

  const handleDelete = (ref: string) => {
    if (confirm("Are you sure you want to delete this voucher?")) {
      if (deleteVoucher(ref)) {
        const updated = getAllVouchers();
        setVouchers(updated);
        if (selectedRef === ref && updated.length > 0) {
          setSelectedRef(updated[0].ref);
        } else if (updated.length === 0) {
          setSelectedRef(null);
        }
      }
    }
  };

  const getStatusBadge = (voucher: Voucher) => {
    const now = new Date();
    const isExpired = new Date(voucher.expiresAt) <= now;

    if (isExpired || voucher.status === "expired") {
      return <Badge variant="destructive">Expired</Badge>;
    }
    if (voucher.status === "active") {
      return (
        <Badge variant="default" className="bg-green-600">
          Active
        </Badge>
      );
    }
    return <Badge variant="secondary">Inactive</Badge>;
  };

  const downloadPdf = () => {
    const win = window.open("", "_blank");
    if (!win || !selected) return;
    win.document.write(
      `<!doctype html><html><head><title>Voucher</title></head><body>`
    );
    win.document.write(`<h2>Booking Voucher</h2>`);
    win.document.write(`<p><strong>Reference:</strong> ${selected.ref}</p>`);
    win.document.write(
      `<p><strong>Hotel:</strong> ${selected.hotelName || "N/A"}</p>`
    );
    win.document.write(
      `<p><strong>City:</strong> ${selected.city || "N/A"}</p>`
    );
    win.document.write(
      `<p><strong>Check-in:</strong> ${selected.checkIn || "N/A"}</p>`
    );
    win.document.write(
      `<p><strong>Check-out:</strong> ${selected.checkOut || "N/A"}</p>`
    );
    win.document.write(
      `<p><strong>Total:</strong> ${selected.totalPrice} ${selected.currency}</p>`
    );
    win.document.write(`<p><strong>Status:</strong> ${selected.status}</p>`);
    win.document.write(`</body></html>`);
    win.document.close();
    win.focus();
    win.print();
  };

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyLink = async () => {
    if (!selected) return;
    const url =
      selected.url || `${window.location.origin}/offer/${selected.ref}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {}
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="w-full lg:w-[90%] mx-auto px-4 py-6 md:py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Content 60% */}
          <div className="lg:w-[60%] space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Your Vouchers</CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant={filter === "all" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("all")}
                    >
                      All ({vouchers.length})
                    </Button>
                    <Button
                      variant={filter === "active" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("active")}
                      className={
                        filter === "active"
                          ? "bg-green-600 hover:bg-green-700"
                          : ""
                      }
                    >
                      Active
                    </Button>
                    <Button
                      variant={filter === "inactive" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilter("inactive")}
                    >
                      Inactive
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {filteredVouchers.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="mb-2">No vouchers found</p>
                    <Button onClick={() => router.push("/search")} size="sm">
                      Start Booking
                    </Button>
                  </div>
                ) : (
                  filteredVouchers.map((v) => (
                    <div
                      key={v.ref}
                      className={`p-3 border rounded cursor-pointer transition-colors ${
                        selectedRef === v.ref
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => setSelectedRef(v.ref)}
                    >
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="font-medium truncate">
                              {v.hotelName || "Hotel"}
                            </div>
                            {getStatusBadge(v)}
                          </div>
                          <div className="text-muted-foreground truncate text-xs">
                            {v.city} • {v.checkIn} → {v.checkOut}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-semibold">
                            {v.totalPrice} {v.currency}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Ref: {v.ref}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            {selected && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Voucher Details</CardTitle>
                    {getStatusBadge(selected)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="font-medium">Reference</div>
                      <div>{selected.ref}</div>
                    </div>
                    <div>
                      <div className="font-medium">Status</div>
                      <div className="capitalize">{selected.status}</div>
                    </div>
                    <div>
                      <div className="font-medium">Hotel</div>
                      <div>{selected.hotelName || "N/A"}</div>
                    </div>
                    <div>
                      <div className="font-medium">City</div>
                      <div>{selected.city || "N/A"}</div>
                    </div>
                    <div>
                      <div className="font-medium">Dates</div>
                      <div>
                        {selected.checkIn || "N/A"} →{" "}
                        {selected.checkOut || "N/A"}
                      </div>
                    </div>
                    <div>
                      <div className="font-medium">Total</div>
                      <div>
                        {selected.totalPrice || 0} {selected.currency}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className="font-medium">Expires</div>
                      <div>{new Date(selected.expiresAt).toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2 border-t">
                    <Button onClick={downloadPdf} size="sm">
                      Download PDF
                    </Button>
                    <Button variant="outline" onClick={copyLink} size="sm">
                      Copy Link
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => router.push(`/hotel/${selected.hotelId}`)}
                    >
                      View Hotel
                    </Button>
                    {new Date(selected.expiresAt) > new Date() && (
                      <Button
                        variant={
                          selected.status === "active" ? "secondary" : "default"
                        }
                        size="sm"
                        onClick={() =>
                          handleToggleStatus(selected.ref, selected.status)
                        }
                      >
                        {selected.status === "active"
                          ? "Mark Inactive"
                          : "Mark Active"}
                      </Button>
                    )}
                    <Button
                      size="sm"
                      onClick={() => handleDelete(selected.ref)}
                    >
                      Delete
                    </Button>
                    <Button
                      variant="outline"
                      className="lg:hidden"
                      size="sm"
                      onClick={() => setShowMapMobile(true)}
                    >
                      Show map
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Map 40% */}
          <div className="lg:w-[40%] hidden lg:block">
            <div className="sticky top-8 h-[60vh]">
              {hotel && (
                <RealMap
                  hotels={[hotel]}
                  selectedHotel={hotel}
                  onHotelSelect={() => {}}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile map overlay */}
      {showMapMobile && hotel && (
        <div className="fixed inset-0 z-50 bg-background">
          <div className="h-full flex flex-col">
            <div className="p-2 flex items-center justify-between">
              <div className="font-medium">Map</div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowMapMobile(false)}
              >
                Close
              </Button>
            </div>
            <div className="flex-1">
              <RealMap
                hotels={[hotel]}
                selectedHotel={hotel}
                onHotelSelect={() => {}}
                isMobile
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

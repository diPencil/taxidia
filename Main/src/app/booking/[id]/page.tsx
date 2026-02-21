"use client";

import { useParams, useRouter } from "next/navigation";
import { useApp } from "@/contexts/app-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Users,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  Star,
  Clock,
  ArrowLeft,
  Download,
  Share2,
} from "lucide-react";
import { getBooking } from "@/lib/payment";
import Link from "next/link";

export default function BookingDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { t } = useApp();
  const bookingRef = params.id as string;

  const booking = bookingRef ? getBooking(bookingRef) : null;

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Booking Not Found</h1>
          <p className="text-gray-600 mb-6">
            The booking reference you're looking for doesn't exist.
          </p>
          <Link href="/search">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Search
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Booking Details
                </h1>
                <p className="text-gray-600 mt-2">
                  Reference:{" "}
                  <span className="font-mono font-semibold">{booking.ref}</span>
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-800"
              >
                Confirmed
              </Badge>
              <span className="text-sm text-gray-600">
                Booked on {formatDate(booking.createdAt)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Hotel Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    Hotel Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold">
                      {booking.item.name}
                    </h3>
                    <p className="text-gray-600 capitalize">
                      {booking.item.type}
                    </p>
                  </div>

                  {booking.bookingDetails && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <div>
                          <p className="text-sm font-medium">Check-in</p>
                          <p className="text-sm text-gray-600">
                            {formatDate(booking.bookingDetails.checkIn)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <div>
                          <p className="text-sm font-medium">Check-out</p>
                          <p className="text-sm text-gray-600">
                            {formatDate(booking.bookingDetails.checkOut)}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Guest Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Guest Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {booking.bookingDetails && (
                    <>
                      <div>
                        <h4 className="font-medium mb-2">Main Guest</h4>
                        <p className="text-gray-900">
                          {booking.bookingDetails.mainGuest?.firstName}{" "}
                          {booking.bookingDetails.mainGuest?.lastName}
                        </p>
                      </div>

                      {booking.bookingDetails.additionalGuests &&
                        booking.bookingDetails.additionalGuests.length > 0 && (
                          <div>
                            <h4 className="font-medium mb-2">
                              Additional Guests
                            </h4>
                            <div className="space-y-1">
                              {booking.bookingDetails.additionalGuests.map(
                                (guest: any, index: any) => (
                                  <p key={index} className="text-gray-900">
                                    {guest.firstName} {guest.lastName}
                                  </p>
                                )
                              )}
                            </div>
                          </div>
                        )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium mb-1">Guest Count</h4>
                          <p className="text-gray-600">
                            {booking.bookingDetails.adults} adult
                            {booking.bookingDetails.adults > 1 ? "s" : ""}
                            {booking.bookingDetails.children > 0 && (
                              <span>
                                , {booking.bookingDetails.children} child
                                {booking.bookingDetails.children > 1
                                  ? "ren"
                                  : ""}
                              </span>
                            )}
                          </p>
                        </div>
                        {booking.bookingDetails.childAges &&
                          booking.bookingDetails.childAges.length > 0 && (
                            <div>
                              <h4 className="font-medium mb-1">
                                Children Ages
                              </h4>
                              <p className="text-gray-600">
                                {booking.bookingDetails.childAges.map(
                                  (age: any, index: any) => (
                                    <span key={index}>
                                      {age} years
                                      {index <
                                      booking.bookingDetails.childAges.length -
                                        1
                                        ? ", "
                                        : ""}
                                    </span>
                                  )
                                )}
                              </p>
                            </div>
                          )}
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium">Email</p>
                        <p className="text-sm text-gray-600">
                          {booking.customerInfo.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm font-medium">Phone</p>
                        <p className="text-sm text-gray-600">
                          {booking.customerInfo.phone}
                        </p>
                      </div>
                    </div>
                  </div>

                  {booking.bookingDetails?.contactInfo?.specialRequests && (
                    <div>
                      <h4 className="font-medium mb-1">Special Requests</h4>
                      <p className="text-gray-600 text-sm">
                        {booking.bookingDetails.contactInfo.specialRequests}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Payment Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Payment Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium">Payment Method</p>
                      <p className="text-sm text-gray-600 capitalize">
                        {booking.bookingDetails?.paymentMethod?.replace(
                          "_",
                          " "
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Amount</p>
                      <p className="text-sm text-gray-600">
                        {booking.paymentInfo.currency}{" "}
                        {booking.paymentInfo.amount.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {booking.paymentInfo.cardLast4 && (
                    <div>
                      <p className="text-sm font-medium">Card</p>
                      <p className="text-sm text-gray-600">
                        **** **** **** {booking.paymentInfo.cardLast4}
                      </p>
                    </div>
                  )}

                  {booking.transactionId && (
                    <div>
                      <p className="text-sm font-medium">Transaction ID</p>
                      <p className="text-sm text-gray-600 font-mono">
                        {booking.transactionId}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-6 space-y-6">
                {/* Booking Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle>Booking Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">
                          Base Price
                        </span>
                        <span className="text-sm">
                          ${booking.bookingDetails?.basePrice || 0}
                        </span>
                      </div>

                      {booking.bookingDetails?.defaultCommission > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span className="text-sm">Default Commission</span>
                          <span className="text-sm">
                            +${booking.bookingDetails.defaultCommission}
                          </span>
                        </div>
                      )}

                      {booking.bookingDetails?.customCommission?.value > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span className="text-sm">Custom Commission</span>
                          <span className="text-sm">
                            +$
                            {booking.bookingDetails.customCommission.type ===
                            "percentage"
                              ? (
                                  (booking.bookingDetails.basePrice *
                                    booking.bookingDetails.customCommission
                                      .value) /
                                  100
                                ).toFixed(2)
                              : booking.bookingDetails.customCommission.value.toFixed(
                                  2
                                )}
                          </span>
                        </div>
                      )}

                      {booking.bookingDetails?.redeemedPoints > 0 && (
                        <div className="flex justify-between text-blue-600">
                          <span className="text-sm">Points Discount</span>
                          <span className="text-sm">
                            -$
                            {(
                              booking.bookingDetails.redeemedPoints / 100
                            ).toFixed(2)}
                          </span>
                        </div>
                      )}

                      <Separator />

                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span>${booking.paymentInfo.amount.toFixed(2)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Booking
                    </Button>
                    <Link href="/search" className="block">
                      <Button className="w-full" variant="outline">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Book Another
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Important Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Important Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 mt-0.5 text-gray-500" />
                      <div>
                        <p className="font-medium">Check-in Time</p>
                        <p>3:00 PM - 11:00 PM</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 mt-0.5 text-gray-500" />
                      <div>
                        <p className="font-medium">Check-out Time</p>
                        <p>11:00 AM</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 mt-0.5 text-gray-500" />
                      <div>
                        <p className="font-medium">Hotel Address</p>
                        <p>123 Hotel Street, City, Country</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

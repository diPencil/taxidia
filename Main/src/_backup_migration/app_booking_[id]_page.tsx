"use client";

import { useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  guestDetailsSchema,
  payerInfoSchema,
  bookingSchema,
  GuestDetailsData,
  PayerInfoData,
  BookingData,
} from "@/lib/validation/booking";
import { useCreateBooking } from "@/lib/hooks/useBooking";
import { useSearchStore } from "@/lib/stores/searchStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Wallet, Clock, Shield, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BookingPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const hotelId = params.id as string;
  const roomKey = searchParams.get("room");

  const [paymentMethod, setPaymentMethod] = useState<
    "balance" | "card" | "bnpl"
  >("card");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { selectedHotel, selectedRoom } = useSearchStore();
  const createBooking = useCreateBooking();

  const guestForm = useForm<GuestDetailsData>({
    resolver: zodResolver(guestDetailsSchema),
  });

  const payerForm = useForm<PayerInfoData>({
    resolver: zodResolver(payerInfoSchema),
  });

  const bookingForm = useForm<BookingData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingData) => {
    setIsSubmitting(true);
    try {
      const bookingData = {
        ...data,
        roomKey: roomKey || "",
        paymentMethod,
      };

      const result = await createBooking.mutateAsync(bookingData);
      router.push(`/booking/${result.booking.id}/voucher`);
    } catch (error) {
      console.error("Booking failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency.toUpperCase(),
    }).format(price);
  };

  if (!selectedHotel || !selectedRoom) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No Room Selected
            </h2>
            <p className="text-gray-600 mb-4">
              Please go back and select a room first.
            </p>
            <Button onClick={() => router.back()}>Go Back</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={bookingForm.handleSubmit(onSubmit)}
              className="space-y-8"
            >
              {/* Guest Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Guest Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        {...guestForm.register("firstName")}
                        className={
                          guestForm.formState.errors.firstName
                            ? "border-red-500"
                            : ""
                        }
                      />
                      {guestForm.formState.errors.firstName && (
                        <p className="text-sm text-red-500">
                          {guestForm.formState.errors.firstName.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        {...guestForm.register("lastName")}
                        className={
                          guestForm.formState.errors.lastName
                            ? "border-red-500"
                            : ""
                        }
                      />
                      {guestForm.formState.errors.lastName && (
                        <p className="text-sm text-red-500">
                          {guestForm.formState.errors.lastName.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        {...guestForm.register("email")}
                        className={
                          guestForm.formState.errors.email
                            ? "border-red-500"
                            : ""
                        }
                      />
                      {guestForm.formState.errors.email && (
                        <p className="text-sm text-red-500">
                          {guestForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        {...guestForm.register("phone")}
                        className={
                          guestForm.formState.errors.phone
                            ? "border-red-500"
                            : ""
                        }
                      />
                      {guestForm.formState.errors.phone && (
                        <p className="text-sm text-red-500">
                          {guestForm.formState.errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nationality">Nationality *</Label>
                    <Select
                      onValueChange={(value) =>
                        guestForm.setValue("nationality", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select nationality" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="US">United States</SelectItem>
                        <SelectItem value="UK">United Kingdom</SelectItem>
                        <SelectItem value="CA">Canada</SelectItem>
                        <SelectItem value="AU">Australia</SelectItem>
                        <SelectItem value="DE">Germany</SelectItem>
                        <SelectItem value="FR">France</SelectItem>
                        <SelectItem value="IT">Italy</SelectItem>
                        <SelectItem value="ES">Spain</SelectItem>
                        <SelectItem value="SA">Saudi Arabia</SelectItem>
                        <SelectItem value="AE">United Arab Emirates</SelectItem>
                        <SelectItem value="EG">Egypt</SelectItem>
                      </SelectContent>
                    </Select>
                    {guestForm.formState.errors.nationality && (
                      <p className="text-sm text-red-500">
                        {guestForm.formState.errors.nationality.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="specialRequests">Special Requests</Label>
                    <Textarea
                      id="specialRequests"
                      placeholder="Any special requests or requirements..."
                      {...guestForm.register("specialRequests")}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Payer Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Payer Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="payerFirstName">First Name *</Label>
                      <Input
                        id="payerFirstName"
                        {...payerForm.register("firstName")}
                        className={
                          payerForm.formState.errors.firstName
                            ? "border-red-500"
                            : ""
                        }
                      />
                      {payerForm.formState.errors.firstName && (
                        <p className="text-sm text-red-500">
                          {payerForm.formState.errors.firstName.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="payerLastName">Last Name *</Label>
                      <Input
                        id="payerLastName"
                        {...payerForm.register("lastName")}
                        className={
                          payerForm.formState.errors.lastName
                            ? "border-red-500"
                            : ""
                        }
                      />
                      {payerForm.formState.errors.lastName && (
                        <p className="text-sm text-red-500">
                          {payerForm.formState.errors.lastName.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="payerEmail">Email *</Label>
                      <Input
                        id="payerEmail"
                        type="email"
                        {...payerForm.register("email")}
                        className={
                          payerForm.formState.errors.email
                            ? "border-red-500"
                            : ""
                        }
                      />
                      {payerForm.formState.errors.email && (
                        <p className="text-sm text-red-500">
                          {payerForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="payerPhone">Phone *</Label>
                      <Input
                        id="payerPhone"
                        type="tel"
                        {...payerForm.register("phone")}
                        className={
                          payerForm.formState.errors.phone
                            ? "border-red-500"
                            : ""
                        }
                      />
                      {payerForm.formState.errors.phone && (
                        <p className="text-sm text-red-500">
                          {payerForm.formState.errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      {...payerForm.register("address")}
                      className={
                        payerForm.formState.errors.address
                          ? "border-red-500"
                          : ""
                      }
                    />
                    {payerForm.formState.errors.address && (
                      <p className="text-sm text-red-500">
                        {payerForm.formState.errors.address.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        {...payerForm.register("city")}
                        className={
                          payerForm.formState.errors.city
                            ? "border-red-500"
                            : ""
                        }
                      />
                      {payerForm.formState.errors.city && (
                        <p className="text-sm text-red-500">
                          {payerForm.formState.errors.city.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="country">Country *</Label>
                      <Select
                        onValueChange={(value) =>
                          payerForm.setValue("country", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="US">United States</SelectItem>
                          <SelectItem value="UK">United Kingdom</SelectItem>
                          <SelectItem value="CA">Canada</SelectItem>
                          <SelectItem value="AU">Australia</SelectItem>
                          <SelectItem value="DE">Germany</SelectItem>
                          <SelectItem value="FR">France</SelectItem>
                          <SelectItem value="IT">Italy</SelectItem>
                          <SelectItem value="ES">Spain</SelectItem>
                          <SelectItem value="SA">Saudi Arabia</SelectItem>
                          <SelectItem value="AE">
                            United Arab Emirates
                          </SelectItem>
                          <SelectItem value="EG">Egypt</SelectItem>
                        </SelectContent>
                      </Select>
                      {payerForm.formState.errors.country && (
                        <p className="text-sm text-red-500">
                          {payerForm.formState.errors.country.message}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={paymentMethod}
                    onValueChange={(value) => setPaymentMethod(value as any)}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 p-4 border rounded-lg">
                        <RadioGroupItem value="card" id="card" />
                        <Label
                          htmlFor="card"
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <CreditCard className="w-5 h-5" />
                          <span>Credit/Debit Card</span>
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3 p-4 border rounded-lg">
                        <RadioGroupItem value="balance" id="balance" />
                        <Label
                          htmlFor="balance"
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <Wallet className="w-5 h-5" />
                          <span>Account Balance</span>
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3 p-4 border rounded-lg">
                        <RadioGroupItem value="bnpl" id="bnpl" />
                        <Label
                          htmlFor="bnpl"
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <Clock className="w-5 h-5" />
                          <span>Pay Later (BNPL)</span>
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>

                  {paymentMethod === "card" && (
                    <div className="mt-6 space-y-4">
                      <h4 className="font-semibold">Card Details</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input
                            id="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            {...bookingForm.register("cardDetails.number")}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cardHolder">Cardholder Name</Label>
                          <Input
                            id="cardHolder"
                            placeholder="John Doe"
                            {...bookingForm.register("cardDetails.holderName")}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiryMonth">Month</Label>
                          <Select
                            onValueChange={(value) =>
                              bookingForm.setValue(
                                "cardDetails.expiryMonth",
                                value
                              )
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="MM" />
                            </SelectTrigger>
                            <SelectContent>
                              {Array.from({ length: 12 }, (_, i) => (
                                <SelectItem
                                  key={i + 1}
                                  value={(i + 1).toString().padStart(2, "0")}
                                >
                                  {(i + 1).toString().padStart(2, "0")}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="expiryYear">Year</Label>
                          <Select
                            onValueChange={(value) =>
                              bookingForm.setValue(
                                "cardDetails.expiryYear",
                                value
                              )
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="YYYY" />
                            </SelectTrigger>
                            <SelectContent>
                              {Array.from({ length: 10 }, (_, i) => (
                                <SelectItem
                                  key={i}
                                  value={(
                                    new Date().getFullYear() + i
                                  ).toString()}
                                >
                                  {new Date().getFullYear() + i}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            placeholder="123"
                            {...bookingForm.register("cardDetails.cvv")}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Hidden inputs for form submission */}
              <input
                type="hidden"
                {...bookingForm.register("roomKey")}
                value={roomKey || ""}
              />
              <input
                type="hidden"
                {...bookingForm.register("guestDetails")}
                value={JSON.stringify(guestForm.getValues())}
              />
              <input
                type="hidden"
                {...bookingForm.register("payerInfo")}
                value={JSON.stringify(payerForm.getValues())}
              />
              <input
                type="hidden"
                {...bookingForm.register("paymentMethod")}
                value={paymentMethod}
              />

              <Button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 text-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Processing..." : "Complete Booking"}
              </Button>
            </form>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg">
                    {selectedHotel.name}
                  </h4>
                  <p className="text-sm text-gray-600">{selectedHotel.city}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: selectedHotel.stars }, (_, i) => (
                      <span key={i} className="text-yellow-400">
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h5 className="font-medium mb-2">Room Details</h5>
                  <p className="text-sm text-gray-600">{selectedRoom.type}</p>
                  <p className="text-sm text-gray-600">
                    {selectedRoom.mealPlan}
                  </p>
                  {selectedRoom.features.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {selectedRoom.features.slice(0, 3).map((feature, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="text-xs"
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Room Price</span>
                    <span>
                      {formatPrice(selectedRoom.price, selectedRoom.currency)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Taxes & Fees</span>
                    <span>
                      {formatPrice(
                        selectedRoom.price * 0.1,
                        selectedRoom.currency
                      )}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>
                      {formatPrice(
                        selectedRoom.price * 1.1,
                        selectedRoom.currency
                      )}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    <span>Free cancellation up to 24 hours</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Instant confirmation</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}



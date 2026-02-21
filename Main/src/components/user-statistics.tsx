"use client";

import { useEffect, useState } from "react";
import { getAllVouchers, getActiveVouchers } from "@/lib/offer";
import type { BookingData } from "@/lib/payment";

interface UserStats {
  totalBookings: number;
  totalVouchers: number;
  activeVouchers: number;
  totalSpent: number;
  currency: string;
}

export function UserStatistics() {
  const [stats, setStats] = useState<UserStats>({
    totalBookings: 0,
    totalVouchers: 0,
    activeVouchers: 0,
    totalSpent: 0,
    currency: "USD",
  });

  useEffect(() => {
    // Calculate stats from localStorage
    const calculateStats = () => {
      // Get bookings
      const bookings: BookingData[] = JSON.parse(
        localStorage.getItem("bookings") || "[]"
      );

      // Get vouchers
      const allVouchers = getAllVouchers();
      const activeVouchers = getActiveVouchers();

      // Calculate total spent
      let totalSpent = 0;
      let currency = "USD";
      if (bookings.length > 0) {
        totalSpent = bookings.reduce((sum, booking) => {
          const amount = booking.paymentInfo?.amount || 0;
          if (amount > 0 && currency === "USD") {
            currency = booking.paymentInfo?.currency || "USD";
          }
          return sum + amount;
        }, 0);
        // Use currency from first booking or default to USD
        currency = bookings[0]?.paymentInfo?.currency || "USD";
      }
      
      // If no bookings but vouchers exist, use voucher currency
      if (bookings.length === 0 && allVouchers.length > 0) {
        currency = allVouchers[0]?.currency || "USD";
      }

      setStats({
        totalBookings: bookings.length,
        totalVouchers: allVouchers.length,
        activeVouchers: activeVouchers.length,
        totalSpent,
        currency,
      });
    };

    calculateStats();

    // Update stats when localStorage changes
    const handleStorageChange = () => {
      calculateStats();
    };

    window.addEventListener("storage", handleStorageChange);
    
    // Also check periodically for same-tab updates
    const interval = setInterval(calculateStats, 2000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-background w-full">

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {/* Total Bookings */}
        <div className="bg-card rounded-lg text-center flex flex-col items-center justify-center w-full">
          <h3
            className="text-3xl font-bold text-foreground mb-2"
            style={{
              fontFamily: "var(--e-global-typography-primary-font-family)",
              fontWeight: "var(--e-global-typography-primary-font-weight)",
            }}
          >
            {stats.totalBookings}
          </h3>
          <p
            className="text-muted-foreground"
            style={{
              fontFamily: "var(--e-global-typography-text-font-family)",
              fontWeight: "var(--e-global-typography-text-font-weight)",
            }}
          >
            Total Bookings
          </p>
        </div>

        {/* Total Vouchers */}
        <div className="bg-card rounded-lg text-center flex flex-col items-center justify-center w-full">
          
          <h3
            className="text-3xl font-bold text-foreground mb-2"
            style={{
              fontFamily: "var(--e-global-typography-primary-font-family)",
              fontWeight: "var(--e-global-typography-primary-font-weight)",
            }}
          >
            {stats.totalVouchers}
          </h3>
          <p
            className="text-muted-foreground"
            style={{
              fontFamily: "var(--e-global-typography-text-font-family)",
              fontWeight: "var(--e-global-typography-text-font-weight)",
            }}
          >
            Total Vouchers
          </p>
        </div>

        {/* Active Vouchers */}
        <div className="bg-card rounded-lg text-center flex flex-col items-center justify-center w-full">
          <h3
            className="text-3xl font-bold text-foreground mb-2"
            style={{
              fontFamily: "var(--e-global-typography-primary-font-family)",
              fontWeight: "var(--e-global-typography-primary-font-weight)",
            }}
          >
            {stats.activeVouchers}
          </h3>
          <p
            className="text-muted-foreground"
            style={{
              fontFamily: "var(--e-global-typography-text-font-family)",
              fontWeight: "var(--e-global-typography-text-font-weight)",
            }}
          >
            Active Vouchers
          </p>
        </div>

        {/* Total Spent */}
        <div className="bg-card rounded-lg text-center flex flex-col items-center justify-center w-full">
          <h3
            className="text-3xl font-bold text-foreground mb-2"
            style={{
              fontFamily: "var(--e-global-typography-primary-font-family)",
              fontWeight: "var(--e-global-typography-primary-font-weight)",
            }}
          >
            {formatCurrency(stats.totalSpent, stats.currency)}
          </h3>
          <p
            className="text-muted-foreground"
            style={{
              fontFamily: "var(--e-global-typography-text-font-family)",
              fontWeight: "var(--e-global-typography-text-font-weight)",
            }}
          >
            Total Spent
          </p>
        </div>
      </div>
    </div>
  );
}

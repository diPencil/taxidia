export function generateOfferRef(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "TX-";
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function buildOfferLink({
  ref,
  type,
  currency,
  lang,
  params,
}: {
  ref: string;
  type: string;
  currency: string;
  lang: string;
  params: Record<string, string>;
}) {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const searchParams = new URLSearchParams(params);
  return `${origin}/offer/${ref}?type=${type}&currency=${currency}&lang=${lang}&${searchParams}`;
}

export function moneyFormat(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
  }).format(amount);
}

export function persistLastOffer({
  ref,
  url,
  expiresAt,
  hotelId,
}: {
  ref: string;
  url: string;
  expiresAt: string;
  hotelId?: string;
}) {
  if (typeof window !== "undefined") {
    localStorage.setItem(
      "lastOffer",
      JSON.stringify({ ref, url, expiresAt, hotelId })
    );
  }
}

export function getLastOffer(): {
  ref: string;
  url: string;
  expiresAt: string;
  hotelId?: string;
} | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem("lastOffer");
    if (!stored) return null;
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

// Voucher types and management
export type VoucherStatus = "active" | "inactive" | "expired";

export interface Voucher {
  ref: string;
  url: string;
  hotelId: string;
  hotelName?: string;
  city?: string;
  checkIn?: string;
  checkOut?: string;
  currency: string;
  totalPrice?: number;
  createdAt: string;
  expiresAt: string;
  status: VoucherStatus;
}

const VOUCHERS_KEY = "taxidia_vouchers";

export function persistVoucher(voucher: Voucher): void {
  if (typeof window === "undefined") return;
  try {
    const vouchers = getAllVouchers();
    // Check if voucher already exists
    const existingIndex = vouchers.findIndex((v) => v.ref === voucher.ref);
    if (existingIndex >= 0) {
      // Update existing voucher
      vouchers[existingIndex] = voucher;
    } else {
      // Add new voucher
      vouchers.push(voucher);
    }
    localStorage.setItem(VOUCHERS_KEY, JSON.stringify(vouchers));
  } catch (error) {
    console.error("Failed to persist voucher:", error);
  }
}

export function getAllVouchers(): Voucher[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(VOUCHERS_KEY);
    if (!stored) return [];
    const vouchers = JSON.parse(stored) as Voucher[];
    // Auto-update expired vouchers
    const updated = vouchers.map((v) => {
      if (
        v.status === "active" &&
        new Date(v.expiresAt) < new Date()
      ) {
        return { ...v, status: "expired" as VoucherStatus };
      }
      return v;
    });
    // Save if any were updated
    if (updated.some((v, i) => v.status !== vouchers[i].status)) {
      localStorage.setItem(VOUCHERS_KEY, JSON.stringify(updated));
    }
    return updated;
  } catch {
    return [];
  }
}

export function updateVoucherStatus(
  ref: string,
  status: VoucherStatus
): boolean {
  if (typeof window === "undefined") return false;
  try {
    const vouchers = getAllVouchers();
    const index = vouchers.findIndex((v) => v.ref === ref);
    if (index < 0) return false;
    vouchers[index].status = status;
    localStorage.setItem(VOUCHERS_KEY, JSON.stringify(vouchers));
    return true;
  } catch {
    return false;
  }
}

export function getActiveVouchers(): Voucher[] {
  const now = new Date();
  return getAllVouchers().filter(
    (v) => v.status === "active" && new Date(v.expiresAt) > now
  );
}

export function getInactiveVouchers(): Voucher[] {
  const now = new Date();
  return getAllVouchers().filter(
    (v) => v.status === "inactive" || v.status === "expired" || new Date(v.expiresAt) <= now
  );
}

export function deleteVoucher(ref: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const vouchers = getAllVouchers();
    const filtered = vouchers.filter((v) => v.ref !== ref);
    localStorage.setItem(VOUCHERS_KEY, JSON.stringify(filtered));
    return true;
  } catch {
    return false;
  }
}

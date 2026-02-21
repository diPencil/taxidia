export type QuoteItem = {
  id: string;
  ref: string;
  hotelId: string;
  hotelName: string;
  city: string;
  checkIn: string;
  checkOut: string;
  rooms: number;
  adults: number;
  children: number;
  currency: string;
  totalPrice: number;
  coordinates?: { lat: number; lng: number };
  createdAt: string;
};

export const quotesMock: QuoteItem[] = [
  {
    id: "q1",
    ref: "TXD-4F8Z1",
    hotelId: "h1",
    hotelName: "Grand Riverside Hotel",
    city: "Istanbul",
    checkIn: "2025-12-20",
    checkOut: "2025-12-24",
    rooms: 1,
    adults: 2,
    children: 0,
    currency: "USD",
    totalPrice: 420,
    coordinates: { lat: 41.0082, lng: 28.9784 },
    createdAt: new Date().toISOString(),
  },
  {
    id: "q2",
    ref: "TXD-9K2M7",
    hotelId: "h2",
    hotelName: "Sea Breeze Resort",
    city: "Dubai",
    checkIn: "2026-01-10",
    checkOut: "2026-01-14",
    rooms: 2,
    adults: 3,
    children: 1,
    currency: "USD",
    totalPrice: 860,
    coordinates: { lat: 25.2048, lng: 55.2708 },
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];



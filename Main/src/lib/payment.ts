// Fake payment processing utilities
export interface PaymentData {
  cardNumber: string
  expiryDate: string
  cvv: string
  cardName: string
  amount: number
  currency: string
}

export interface PaymentResult {
  success: boolean
  transactionId?: string
  error?: string
}

export async function processPayment(paymentData: PaymentData): Promise<PaymentResult> {
  await new Promise((resolve) => setTimeout(resolve, 2000))
  const cardNumber = paymentData.cardNumber.replace(/\s/g, "")
  if (cardNumber === "4000000000000002") {
    return { success: false, error: "Card declined - insufficient funds" }
  }
  if (cardNumber === "4000000000000119") {
    return { success: false, error: "Card declined - processing error" }
  }
  if (cardNumber === "4000000000000127") {
    return { success: false, error: "Card declined - incorrect CVC" }
  }
  return { success: true, transactionId: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` }
}

export function generateBookingReference(): string {
  const prefix = "TXD"
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substr(2, 4).toUpperCase()
  return `${prefix}${timestamp}${random}`
}

export interface BookingData {
  ref: string
  transactionId: string
  item: any
  type: string
  customerInfo: {
    firstName: string
    lastName: string
    email: string
    phone: string
  }
  paymentInfo: {
    cardLast4: string
    amount: number
    currency: string
  }
  createdAt: string
  bookingDetails?: any
  transactionId?: string
}

export function saveBooking(bookingData: BookingData): void {
  const existingBookings = JSON.parse(localStorage.getItem("bookings") || "[]")
  existingBookings.push(bookingData)
  localStorage.setItem("bookings", JSON.stringify(existingBookings))
}

export function getBooking(ref: string): BookingData | null {
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]")
  return bookings.find((booking: BookingData) => booking.ref === ref) || null
}



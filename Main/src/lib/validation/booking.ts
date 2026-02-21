import { z } from 'zod'

export const guestDetailsSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  nationality: z.string().min(1, 'Nationality is required'),
  specialRequests: z.string().optional(),
})

export const payerInfoSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  country: z.string().min(1, 'Country is required'),
})

export const bookingSchema = z.object({
  roomKey: z.string().min(1, 'Room selection is required'),
  guestDetails: guestDetailsSchema,
  payerInfo: payerInfoSchema,
  paymentMethod: z.enum(['balance', 'card', 'bnpl']),
  cardDetails: z.object({
    number: z.string().min(13, 'Invalid card number'),
    expiryMonth: z.string().min(1, 'Expiry month is required'),
    expiryYear: z.string().min(1, 'Expiry year is required'),
    cvv: z.string().min(3, 'CVV is required'),
    holderName: z.string().min(1, 'Cardholder name is required'),
  }).optional(),
})

export type GuestDetailsData = z.infer<typeof guestDetailsSchema>
export type PayerInfoData = z.infer<typeof payerInfoSchema>
export type BookingData = z.infer<typeof bookingSchema>

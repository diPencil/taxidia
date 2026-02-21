import { useMutation, useQuery } from '@tanstack/react-query'
import { apiClient } from '../api/client'
import { BookingData } from '../validation/booking'

export const useCreateBooking = () => {
  return useMutation({
    mutationFn: async (data: BookingData) => {
      return apiClient.post('/booking/create', data)
    },
  })
}

export const useBooking = (bookingId: string) => {
  return useQuery({
    queryKey: ['booking', bookingId],
    queryFn: async () => {
      return apiClient.get(`/booking/${bookingId}`)
    },
    enabled: !!bookingId,
  })
}

export const useCancelBooking = () => {
  return useMutation({
    mutationFn: async (bookingId: string) => {
      return apiClient.post(`/booking/${bookingId}/cancel`)
    },
  })
}

export const useBookingVoucher = (bookingId: string) => {
  return useQuery({
    queryKey: ['booking', bookingId, 'voucher'],
    queryFn: async () => {
      return apiClient.get(`/booking/${bookingId}/voucher`)
    },
    enabled: !!bookingId,
  })
}

export const useDashboardBookings = () => {
  return useQuery({
    queryKey: ['bookings', 'dashboard'],
    queryFn: async () => {
      return apiClient.get('/dashboard/bookings')
    },
  })
}

export const useBalance = () => {
  return useQuery({
    queryKey: ['balance'],
    queryFn: async () => {
      return apiClient.get('/dashboard/balance')
    },
  })
}

'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { useBooking, useBookingVoucher } from '@/lib/hooks/useBooking'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Download, Share2, QrCode, Calendar, Clock, MapPin, Phone, Mail, User, CreditCard } from 'lucide-react'
import Link from 'next/link'

export default function VoucherPage() {
	const params = useParams()
	const bookingId = params.id as string
	const [isDownloading, setIsDownloading] = useState(false)
	const [isSharing, setIsSharing] = useState(false)

	const { data: booking, isLoading: bookingLoading } = useBooking(bookingId)
	const { data: voucher, isLoading: voucherLoading } = useBookingVoucher(bookingId)

	const handleDownload = async () => {
		setIsDownloading(true)
		try {
			// Download PDF voucher
			const response = await fetch(`/api/booking/${bookingId}/voucher/download`)
			const blob = await response.blob()
			const url = window.URL.createObjectURL(blob)
			const a = document.createElement('a')
			a.href = url
			a.download = `booking-voucher-${bookingId}.pdf`
			document.body.appendChild(a)
			a.click()
			window.URL.revokeObjectURL(url)
			document.body.removeChild(a)
		} catch (error) {
			console.error('Download failed:', error)
		} finally {
			setIsDownloading(false)
		}
	}

	const handleShare = async () => {
		setIsSharing(true)
		try {
			if (navigator.share) {
				await navigator.share({
					title: 'Booking Voucher',
					text: `Check out my booking at ${booking?.hotel?.name}`,
					url: window.location.href,
				})
			} else {
				// Fallback: copy to clipboard
				await navigator.clipboard.writeText(window.location.href)
				alert('Link copied to clipboard!')
			}
		} catch (error) {
			console.error('Share failed:', error)
		} finally {
			setIsSharing(false)
		}
	}

	const formatPrice = (price: number, currency: string) => {
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: currency.toUpperCase(),
		}).format(price)
	}

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString('en-US', {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric',
		})
	}

	if (bookingLoading || voucherLoading) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<div className="animate-pulse">
					<div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
					<div className="h-64 bg-gray-200 rounded"></div>
				</div>
			</div>
		)
	}

	if (!booking) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center">
				<Card className="max-w-md">
					<CardContent className="p-6 text-center">
						<h2 className="text-xl font-semibold text-gray-900 mb-2">Booking Not Found</h2>
						<p className="text-gray-600 mb-4">The booking you're looking for doesn't exist.</p>
						<Link href="/dashboard">
							<Button>Go to Dashboard</Button>
						</Link>
					</CardContent>
				</Card>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* Header */}
				<div className="text-center mb-8">
					<h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
					<p className="text-gray-600">Your booking has been successfully confirmed</p>
				</div>

				{/* Actions */}
				<div className="flex justify-center gap-4 mb-8">
					<Button
						onClick={handleDownload}
						disabled={isDownloading}
						className="flex items-center gap-2"
					>
						<Download className="w-4 h-4" />
						{isDownloading ? 'Downloading...' : 'Download PDF'}
					</Button>
					<Button
						onClick={handleShare}
						disabled={isSharing}
						variant="outline"
						className="flex items-center gap-2"
					>
						<Share2 className="w-4 h-4" />
						{isSharing ? 'Sharing...' : 'Share'}
					</Button>
				</div>

				{/* Voucher */}
				<Card className="mb-8">
					<CardHeader className="text-center">
						<CardTitle className="text-2xl">Booking Voucher</CardTitle>
						<p className="text-gray-600">Booking Reference: {booking.booking_reference}</p>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
							{/* Hotel Information */}
							<div className="space-y-4">
								<h3 className="text-lg font-semibold">Hotel Information</h3>
								<div>
									<h4 className="font-medium text-lg">{booking.hotel?.name}</h4>
									<p className="text-gray-600">{booking.hotel?.address}</p>
									<p className="text-gray-600">{booking.hotel?.city}, {booking.hotel?.country}</p>
								</div>

								<div className="flex items-center gap-2">
									<Phone className="w-4 h-4 text-gray-500" />
									<span className="text-sm">{booking.hotel?.phone || 'N/A'}</span>
								</div>

								<div className="flex items-center gap-2">
									<Mail className="w-4 h-4 text-gray-500" />
									<span className="text-sm">{booking.hotel?.email || 'N/A'}</span>
								</div>
							</div>

							{/* Booking Details */}
							<div className="space-y-4">
								<h3 className="text-lg font-semibold">Booking Details</h3>

								<div className="space-y-2">
									<div className="flex items-center gap-2">
										<Calendar className="w-4 h-4 text-gray-500" />
										<span className="text-sm">
											Check-in: {formatDate(booking.check_in_date)}
										</span>
									</div>

									<div className="flex items-center gap-2">
										<Calendar className="w-4 h-4 text-gray-500" />
										<span className="text-sm">
											Check-out: {formatDate(booking.check_out_date)}
										</span>
									</div>

									<div className="flex items-center gap-2">
										<Clock className="w-4 h-4 text-gray-500" />
										<span className="text-sm">
											Duration: {booking.nights} night(s)
										</span>
									</div>
								</div>

								<div className="pt-4">
									<h4 className="font-medium mb-2">Room Details</h4>
									<p className="text-sm text-gray-600">{booking.room_type}</p>
									<p className="text-sm text-gray-600">{booking.meal_plan}</p>
									<p className="text-sm text-gray-600">
										{booking.guests} guest(s) • {booking.rooms} room(s)
									</p>
								</div>
							</div>
						</div>

						<Separator className="my-6" />

						{/* Guest Information */}
						<div className="space-y-4">
							<h3 className="text-lg font-semibold">Guest Information</h3>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<div>
									<h4 className="font-medium mb-2">Primary Guest</h4>
									<div className="space-y-1">
										<div className="flex items-center gap-2">
											<User className="w-4 h-4 text-gray-500" />
											<span className="text-sm">
												{booking.guest_first_name} {booking.guest_last_name}
											</span>
										</div>
										<div className="flex items-center gap-2">
											<Mail className="w-4 h-4 text-gray-500" />
											<span className="text-sm">{booking.guest_email}</span>
										</div>
										<div className="flex items-center gap-2">
											<Phone className="w-4 h-4 text-gray-500" />
											<span className="text-sm">{booking.guest_phone}</span>
										</div>
									</div>
								</div>

								<div>
									<h4 className="font-medium mb-2">Payment Information</h4>
									<div className="space-y-1">
										<div className="flex items-center gap-2">
											<CreditCard className="w-4 h-4 text-gray-500" />
											<span className="text-sm">
												{booking.payment_method === 'card' ? 'Credit Card' :
													booking.payment_method === 'balance' ? 'Account Balance' :
														'Pay Later (BNPL)'}
											</span>
										</div>
										<div className="text-sm text-gray-600">
											Status: <Badge variant="secondary">{booking.status}</Badge>
										</div>
									</div>
								</div>
							</div>
						</div>

						<Separator className="my-6" />

						{/* Pricing */}
						<div className="space-y-4">
							<h3 className="text-lg font-semibold">Pricing Summary</h3>
							<div className="space-y-2">
								<div className="flex justify-between">
									<span className="text-gray-600">Room Price</span>
									<span>{formatPrice(booking.room_price, booking.currency)}</span>
								</div>
								<div className="flex justify-between">
									<span className="text-gray-600">Taxes & Fees</span>
									<span>{formatPrice(booking.taxes_fees, booking.currency)}</span>
								</div>
								{booking.commission > 0 && (
									<div className="flex justify-between">
										<span className="text-gray-600">Commission</span>
										<span>{formatPrice(booking.commission, booking.currency)}</span>
									</div>
								)}
								<Separator />
								<div className="flex justify-between font-semibold text-lg">
									<span>Total Paid</span>
									<span>{formatPrice(booking.total_amount, booking.currency)}</span>
								</div>
							</div>
						</div>

						{/* QR Code */}
						<div className="text-center mt-8">
							<div className="inline-block p-4 bg-white border rounded-lg">
								<QrCode className="w-32 h-32 text-gray-400" />
								<p className="text-sm text-gray-600 mt-2">Scan for check-in</p>
							</div>
						</div>

						{/* Important Notes */}
						<div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
							<h4 className="font-medium text-yellow-800 mb-2">Important Notes</h4>
							<ul className="text-sm text-yellow-700 space-y-1">
								<li>• Please arrive at the hotel with a valid ID</li>
								<li>• Check-in time is typically 3:00 PM</li>
								<li>• Check-out time is typically 11:00 AM</li>
								<li>• Contact the hotel directly for any special requests</li>
								<li>• Keep this voucher for your records</li>
							</ul>
						</div>
					</CardContent>
				</Card>

				{/* Next Steps */}
				<Card>
					<CardHeader>
						<CardTitle>What's Next?</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="flex items-start gap-3">
							<div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold text-sm">
								1
							</div>
							<div>
								<h4 className="font-medium">Save Your Voucher</h4>
								<p className="text-sm text-gray-600">Download the PDF voucher and keep it handy for check-in</p>
							</div>
						</div>

						<div className="flex items-start gap-3">
							<div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold text-sm">
								2
							</div>
							<div>
								<h4 className="font-medium">Contact the Hotel</h4>
								<p className="text-sm text-gray-600">Reach out to the hotel for any special requests or questions</p>
							</div>
						</div>

						<div className="flex items-start gap-3">
							<div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-semibold text-sm">
								3
							</div>
							<div>
								<h4 className="font-medium">Enjoy Your Stay</h4>
								<p className="text-sm text-gray-600">Have a wonderful time at your destination!</p>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Footer Actions */}
				<div className="text-center mt-8">
					<Link href="/dashboard">
						<Button variant="outline" className="mr-4">
							View All Bookings
						</Button>
					</Link>
					<Link href="/">
						<Button>
							Book Another Hotel
						</Button>
					</Link>
				</div>
			</div>
		</div>
	)
}

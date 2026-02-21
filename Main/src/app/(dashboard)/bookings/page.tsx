'use client'

import { useState } from 'react'
import { useDashboardBookings, useCancelBooking } from '@/lib/hooks/useBooking'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
	Calendar,
	Search,
	Filter,
	Download,
	Eye,
	XCircle,
	Clock,
	CheckCircle,
	AlertCircle
} from 'lucide-react'
import Link from 'next/link'

export default function BookingsPage() {
	const [searchTerm, setSearchTerm] = useState('')
	const [statusFilter, setStatusFilter] = useState('all')
	const [sortBy, setSortBy] = useState('newest')

	const { data: bookings, isLoading } = useDashboardBookings()
	const cancelBooking = useCancelBooking()

	const formatPrice = (price: number, currency: string) => {
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: currency.toUpperCase(),
		}).format(price)
	}

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
		})
	}

	const getStatusColor = (status: string) => {
		switch (status) {
			case 'confirmed':
				return 'bg-green-100 text-green-800'
			case 'pending':
				return 'bg-yellow-100 text-yellow-800'
			case 'cancelled':
				return 'bg-red-100 text-red-800'
			case 'completed':
				return 'bg-blue-100 text-blue-800'
			default:
				return 'bg-gray-100 text-gray-800'
		}
	}

	const getStatusIcon = (status: string) => {
		switch (status) {
			case 'confirmed':
				return <CheckCircle className="w-4 h-4" />
			case 'pending':
				return <Clock className="w-4 h-4" />
			case 'cancelled':
				return <XCircle className="w-4 h-4" />
			default:
				return <AlertCircle className="w-4 h-4" />
		}
	}

	const handleCancelBooking = async (bookingId: string) => {
		if (confirm('Are you sure you want to cancel this booking?')) {
			try {
				await cancelBooking.mutateAsync(bookingId)
				// Show success message
			} catch (error) {
				console.error('Cancel booking failed:', error)
			}
		}
	}

	const filteredBookings = bookings?.filter(booking => {
		const matchesSearch = booking.hotel?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
			booking.booking_reference?.toLowerCase().includes(searchTerm.toLowerCase())
		const matchesStatus = statusFilter === 'all' || booking.status === statusFilter
		return matchesSearch && matchesStatus
	}) || []

	const sortedBookings = [...filteredBookings].sort((a, b) => {
		switch (sortBy) {
			case 'newest':
				return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
			case 'oldest':
				return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
			case 'checkin':
				return new Date(a.check_in_date).getTime() - new Date(b.check_in_date).getTime()
			case 'price_high':
				return b.total_amount - a.total_amount
			case 'price_low':
				return a.total_amount - b.total_amount
			default:
				return 0
		}
	})

	if (isLoading) {
		return (
			<div className="space-y-6">
				<div className="animate-pulse">
					<div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
					<div className="space-y-4">
						{[...Array(5)].map((_, i) => (
							<div key={i} className="h-32 bg-gray-200 rounded"></div>
						))}
					</div>
				</div>
			</div>
		)
	}

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
					<p className="text-gray-600 mt-2">
						Manage your hotel bookings and reservations
					</p>
				</div>
				<div className="mt-4 sm:mt-0">
					<Link href="/">
						<Button>
							<Calendar className="w-4 h-4 mr-2" />
							Book New Hotel
						</Button>
					</Link>
				</div>
			</div>

			{/* Filters */}
			<Card>
				<CardContent className="p-6">
					<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
						<div className="relative">
							<Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
							<Input
								placeholder="Search bookings..."
								value={searchTerm}
								onChange={(e) => setSearchTerm(e.target.value)}
								className="pl-10"
							/>
						</div>

						<Select value={statusFilter} onValueChange={setStatusFilter}>
							<SelectTrigger>
								<SelectValue placeholder="Filter by status" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">All Status</SelectItem>
								<SelectItem value="confirmed">Confirmed</SelectItem>
								<SelectItem value="pending">Pending</SelectItem>
								<SelectItem value="cancelled">Cancelled</SelectItem>
								<SelectItem value="completed">Completed</SelectItem>
							</SelectContent>
						</Select>

						<Select value={sortBy} onValueChange={setSortBy}>
							<SelectTrigger>
								<SelectValue placeholder="Sort by" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="newest">Newest First</SelectItem>
								<SelectItem value="oldest">Oldest First</SelectItem>
								<SelectItem value="checkin">Check-in Date</SelectItem>
								<SelectItem value="price_high">Price: High to Low</SelectItem>
								<SelectItem value="price_low">Price: Low to High</SelectItem>
							</SelectContent>
						</Select>

						<Button variant="outline" className="flex items-center gap-2">
							<Filter className="w-4 h-4" />
							More Filters
						</Button>
					</div>
				</CardContent>
			</Card>

			{/* Bookings List */}
			{sortedBookings.length > 0 ? (
				<div className="space-y-4">
					{sortedBookings.map((booking) => (
						<Card key={booking.id} className="hover:shadow-md transition-shadow">
							<CardContent className="p-6">
								<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
									<div className="flex-1">
										<div className="flex items-start justify-between mb-4">
											<div>
												<h3 className="text-lg font-semibold text-gray-900 mb-1">
													{booking.hotel?.name}
												</h3>
												<p className="text-gray-600 text-sm">
													{booking.hotel?.city}, {booking.hotel?.country}
												</p>
												<p className="text-gray-500 text-xs mt-1">
													Booking Ref: {booking.booking_reference}
												</p>
											</div>
											<div className="flex items-center gap-2">
												<Badge className={getStatusColor(booking.status)}>
													<span className="flex items-center gap-1">
														{getStatusIcon(booking.status)}
														{booking.status}
													</span>
												</Badge>
											</div>
										</div>

										<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
											<div>
												<p className="text-sm font-medium text-gray-600">Check-in</p>
												<p className="text-sm text-gray-900">{formatDate(booking.check_in_date)}</p>
											</div>
											<div>
												<p className="text-sm font-medium text-gray-600">Check-out</p>
												<p className="text-sm text-gray-900">{formatDate(booking.check_out_date)}</p>
											</div>
											<div>
												<p className="text-sm font-medium text-gray-600">Duration</p>
												<p className="text-sm text-gray-900">{booking.nights} night(s)</p>
											</div>
										</div>

										<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
											<div>
												<p className="text-sm font-medium text-gray-600">Room Details</p>
												<p className="text-sm text-gray-900">
													{booking.room_type} • {booking.meal_plan}
												</p>
												<p className="text-sm text-gray-500">
													{booking.rooms} room(s) • {booking.guests} guest(s)
												</p>
											</div>
											<div>
												<p className="text-sm font-medium text-gray-600">Payment</p>
												<p className="text-sm text-gray-900">
													{booking.payment_method === 'card' ? 'Credit Card' :
														booking.payment_method === 'balance' ? 'Account Balance' :
															'Pay Later (BNPL)'}
												</p>
												<p className="text-sm text-gray-500">
													Booked on {formatDate(booking.created_at)}
												</p>
											</div>
										</div>
									</div>

									<div className="mt-6 lg:mt-0 lg:ml-6 lg:text-right">
										<div className="mb-4">
											<p className="text-2xl font-bold text-gray-900">
												{formatPrice(booking.total_amount, booking.currency)}
											</p>
											<p className="text-sm text-gray-500">Total amount</p>
										</div>

										<div className="flex flex-col sm:flex-row gap-2">
											<Link href={`/booking/${booking.id}/voucher`}>
												<Button variant="outline" size="sm" className="w-full sm:w-auto">
													<Eye className="w-4 h-4 mr-2" />
													View Voucher
												</Button>
											</Link>

											{booking.status === 'confirmed' && (
												<Button
													variant="outline"
													size="sm"
													onClick={() => handleCancelBooking(booking.id)}
													className="w-full sm:w-auto text-red-600 hover:text-red-700"
												>
													<XCircle className="w-4 h-4 mr-2" />
													Cancel
												</Button>
											)}

											<Button variant="outline" size="sm" className="w-full sm:w-auto">
												<Download className="w-4 h-4 mr-2" />
												Download
											</Button>
										</div>
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			) : (
				<Card>
					<CardContent className="p-12 text-center">
						<Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
						<h3 className="text-xl font-semibold text-gray-900 mb-2">No bookings found</h3>
						<p className="text-gray-600 mb-6">
							{searchTerm || statusFilter !== 'all'
								? 'Try adjusting your search criteria'
								: "You haven't made any bookings yet"
							}
						</p>
						<Link href="/">
							<Button>
								<Calendar className="w-4 h-4 mr-2" />
								Book Your First Hotel
							</Button>
						</Link>
					</CardContent>
				</Card>
			)}
		</div>
	)
}

'use client'

import { useDashboardBookings, useBalance } from '@/lib/hooks/useBooking'
import { useUserStore } from '@/lib/stores/userStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
	Calendar,
	Wallet,
	TrendingUp,
	Clock,
	CheckCircle,
	XCircle,
	Plus,
	ArrowRight
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
	const { user } = useUserStore()
	const { data: bookings, isLoading: bookingsLoading } = useDashboardBookings()
	const { data: balance, isLoading: balanceLoading } = useBalance()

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
			default:
				return 'bg-gray-100 text-gray-800'
		}
	}

	const recentBookings = bookings?.slice(0, 5) || []
	const totalBookings = bookings?.length || 0
	const totalSpent = bookings?.reduce((sum, booking) => sum + booking.total_amount, 0) || 0

	return (
		<div className="space-y-8">
			{/* Welcome Section */}
			<div>
				<h1 className="text-3xl font-bold text-gray-900">
					Welcome back, {user?.name?.split(' ')[0]}!
				</h1>
				<p className="text-gray-600 mt-2">
					Here's what's happening with your bookings and account.
				</p>
			</div>

			{/* Stats Cards */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				<Card>
					<CardContent className="p-6">
						<div className="flex items-center">
							<div className="p-2 bg-blue-100 rounded-lg">
								<Calendar className="w-6 h-6 text-blue-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-600">Total Bookings</p>
								<p className="text-2xl font-bold text-gray-900">{totalBookings}</p>
							</div>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardContent className="p-6">
						<div className="flex items-center">
							<div className="p-2 bg-green-100 rounded-lg">
								<TrendingUp className="w-6 h-6 text-green-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-600">Total Spent</p>
								<p className="text-2xl font-bold text-gray-900">
									{formatPrice(totalSpent, 'USD')}
								</p>
							</div>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardContent className="p-6">
						<div className="flex items-center">
							<div className="p-2 bg-purple-100 rounded-lg">
								<Wallet className="w-6 h-6 text-purple-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-600">Account Balance</p>
								<p className="text-2xl font-bold text-gray-900">
									{balanceLoading ? '...' : formatPrice(balance?.amount || 0, balance?.currency || 'USD')}
								</p>
							</div>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardContent className="p-6">
						<div className="flex items-center">
							<div className="p-2 bg-orange-100 rounded-lg">
								<Clock className="w-6 h-6 text-orange-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-600">Upcoming Trips</p>
								<p className="text-2xl font-bold text-gray-900">
									{bookings?.filter(b => new Date(b.check_in_date) > new Date()).length || 0}
								</p>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
				{/* Recent Bookings */}
				<div className="lg:col-span-2">
					<Card>
						<CardHeader className="flex flex-row items-center justify-between">
							<CardTitle>Recent Bookings</CardTitle>
							<Link href="/dashboard/bookings">
								<Button variant="outline" size="sm">
									View All
									<ArrowRight className="w-4 h-4 ml-2" />
								</Button>
							</Link>
						</CardHeader>
						<CardContent>
							{bookingsLoading ? (
								<div className="space-y-4">
									{[...Array(3)].map((_, i) => (
										<div key={i} className="animate-pulse">
											<div className="h-20 bg-gray-200 rounded"></div>
										</div>
									))}
								</div>
							) : recentBookings.length > 0 ? (
								<div className="space-y-4">
									{recentBookings.map((booking) => (
										<div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
											<div className="flex-1">
												<div className="flex items-center gap-3 mb-2">
													<h4 className="font-medium text-gray-900">{booking.hotel?.name}</h4>
													<Badge className={getStatusColor(booking.status)}>
														{booking.status}
													</Badge>
												</div>
												<div className="flex items-center gap-4 text-sm text-gray-600">
													<div className="flex items-center gap-1">
														<Calendar className="w-4 h-4" />
														<span>{formatDate(booking.check_in_date)} - {formatDate(booking.check_out_date)}</span>
													</div>
													<div className="flex items-center gap-1">
														<span>{booking.rooms} room(s) • {booking.guests} guest(s)</span>
													</div>
												</div>
											</div>
											<div className="text-right">
												<p className="font-semibold text-gray-900">
													{formatPrice(booking.total_amount, booking.currency)}
												</p>
												<p className="text-sm text-gray-500">
													{booking.nights} night(s)
												</p>
											</div>
										</div>
									))}
								</div>
							) : (
								<div className="text-center py-8">
									<Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
									<h3 className="text-lg font-semibold text-gray-900 mb-2">No bookings yet</h3>
									<p className="text-gray-600 mb-4">Start exploring and book your first hotel!</p>
									<Link href="/">
										<Button>
											<Plus className="w-4 h-4 mr-2" />
											Book a Hotel
										</Button>
									</Link>
								</div>
							)}
						</CardContent>
					</Card>
				</div>

				{/* Quick Actions & Balance */}
				<div className="space-y-6">
					{/* Quick Actions */}
					<Card>
						<CardHeader>
							<CardTitle>Quick Actions</CardTitle>
						</CardHeader>
						<CardContent className="space-y-3">
							<Link href="/" className="block">
								<Button className="w-full justify-start">
									<Plus className="w-4 h-4 mr-2" />
									Book a Hotel
								</Button>
							</Link>
							<Link href="/dashboard/balance" className="block">
								<Button variant="outline" className="w-full justify-start">
									<Wallet className="w-4 h-4 mr-2" />
									Manage Balance
								</Button>
							</Link>
							<Link href="/dashboard/profile" className="block">
								<Button variant="outline" className="w-full justify-start">
									<User className="w-4 h-4 mr-2" />
									Edit Profile
								</Button>
							</Link>
						</CardContent>
					</Card>

					{/* Account Balance */}
					<Card>
						<CardHeader>
							<CardTitle>Account Balance</CardTitle>
						</CardHeader>
						<CardContent>
							{balanceLoading ? (
								<div className="animate-pulse">
									<div className="h-8 bg-gray-200 rounded mb-2"></div>
									<div className="h-4 bg-gray-200 rounded w-2/3"></div>
								</div>
							) : (
								<div>
									<div className="text-3xl font-bold text-gray-900 mb-2">
										{formatPrice(balance?.amount || 0, balance?.currency || 'USD')}
									</div>
									<p className="text-sm text-gray-600 mb-4">
										Available for bookings and payments
									</p>
									<Link href="/dashboard/balance">
										<Button variant="outline" size="sm" className="w-full">
											View Details
										</Button>
									</Link>
								</div>
							)}
						</CardContent>
					</Card>

					{/* Recent Activity */}
					<Card>
						<CardHeader>
							<CardTitle>Recent Activity</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="space-y-3">
								{recentBookings.slice(0, 3).map((booking) => (
									<div key={booking.id} className="flex items-center gap-3">
										<div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
											{booking.status === 'confirmed' ? (
												<CheckCircle className="w-4 h-4 text-green-600" />
											) : booking.status === 'cancelled' ? (
												<XCircle className="w-4 h-4 text-red-600" />
											) : (
												<Clock className="w-4 h-4 text-yellow-600" />
											)}
										</div>
										<div className="flex-1">
											<p className="text-sm font-medium text-gray-900">
												{booking.status === 'confirmed' ? 'Booking confirmed' :
													booking.status === 'cancelled' ? 'Booking cancelled' :
														'Booking pending'}
											</p>
											<p className="text-xs text-gray-500">
												{booking.hotel?.name} • {formatDate(booking.created_at)}
											</p>
										</div>
									</div>
								))}
								{recentBookings.length === 0 && (
									<p className="text-sm text-gray-500 text-center py-4">
										No recent activity
									</p>
								)}
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	)
}

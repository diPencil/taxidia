'use client'

import { useState } from 'react'
import { useBalance } from '@/lib/hooks/useBooking'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
	Wallet,
	TrendingUp,
	TrendingDown,
	Plus,
	Minus,
	CreditCard,
	History,
	Download
} from 'lucide-react'

export default function BalancePage() {
	const [topUpAmount, setTopUpAmount] = useState('')
	const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false)

	const { data: balance, isLoading } = useBalance()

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
			hour: '2-digit',
			minute: '2-digit',
		})
	}

	const handleTopUp = () => {
		if (topUpAmount && parseFloat(topUpAmount) > 0) {
			// Handle top-up logic
			console.log('Top up amount:', topUpAmount)
			setIsTopUpModalOpen(false)
			setTopUpAmount('')
		}
	}

	// Mock transaction history
	const transactions = [
		{
			id: 1,
			type: 'credit',
			amount: 1000,
			currency: 'USD',
			description: 'Account top-up',
			date: '2024-01-15T10:30:00Z',
			status: 'completed'
		},
		{
			id: 2,
			type: 'debit',
			amount: -250,
			currency: 'USD',
			description: 'Hotel booking payment',
			date: '2024-01-14T15:45:00Z',
			status: 'completed'
		},
		{
			id: 3,
			type: 'credit',
			amount: 500,
			currency: 'USD',
			description: 'Commission earned',
			date: '2024-01-13T09:20:00Z',
			status: 'completed'
		},
		{
			id: 4,
			type: 'debit',
			amount: -150,
			currency: 'USD',
			description: 'Hotel booking payment',
			date: '2024-01-12T14:30:00Z',
			status: 'completed'
		}
	]

	if (isLoading) {
		return (
			<div className="space-y-6">
				<div className="animate-pulse">
					<div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{[...Array(3)].map((_, i) => (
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
					<h1 className="text-3xl font-bold text-gray-900">Account Balance</h1>
					<p className="text-gray-600 mt-2">
						Manage your account balance and transaction history
					</p>
				</div>
				<div className="mt-4 sm:mt-0">
					<Button onClick={() => setIsTopUpModalOpen(true)}>
						<Plus className="w-4 h-4 mr-2" />
						Top Up Balance
					</Button>
				</div>
			</div>

			{/* Balance Overview */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
				<Card>
					<CardContent className="p-6">
						<div className="flex items-center">
							<div className="p-2 bg-blue-100 rounded-lg">
								<Wallet className="w-6 h-6 text-blue-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-600">Current Balance</p>
								<p className="text-2xl font-bold text-gray-900">
									{formatPrice(balance?.amount || 0, balance?.currency || 'USD')}
								</p>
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
								<p className="text-sm font-medium text-gray-600">Total Deposited</p>
								<p className="text-2xl font-bold text-gray-900">
									{formatPrice(1500, 'USD')}
								</p>
							</div>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardContent className="p-6">
						<div className="flex items-center">
							<div className="p-2 bg-red-100 rounded-lg">
								<TrendingDown className="w-6 h-6 text-red-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-600">Total Spent</p>
								<p className="text-2xl font-bold text-gray-900">
									{formatPrice(400, 'USD')}
								</p>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>

			{/* Quick Actions */}
			<Card>
				<CardHeader>
					<CardTitle>Quick Actions</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<Button variant="outline" className="h-20 flex flex-col items-center justify-center">
							<Plus className="w-6 h-6 mb-2" />
							<span>Top Up Balance</span>
						</Button>
						<Button variant="outline" className="h-20 flex flex-col items-center justify-center">
							<CreditCard className="w-6 h-6 mb-2" />
							<span>Payment Methods</span>
						</Button>
						<Button variant="outline" className="h-20 flex flex-col items-center justify-center">
							<Download className="w-6 h-6 mb-2" />
							<span>Export Statement</span>
						</Button>
					</div>
				</CardContent>
			</Card>

			{/* Transaction History */}
			<Card>
				<CardHeader className="flex flex-row items-center justify-between">
					<CardTitle className="flex items-center gap-2">
						<History className="w-5 h-5" />
						Transaction History
					</CardTitle>
					<Button variant="outline" size="sm">
						<Download className="w-4 h-4 mr-2" />
						Export
					</Button>
				</CardHeader>
				<CardContent>
					<div className="space-y-4">
						{transactions.map((transaction) => (
							<div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
								<div className="flex items-center gap-4">
									<div className={`w-10 h-10 rounded-full flex items-center justify-center ${transaction.type === 'credit'
											? 'bg-green-100 text-green-600'
											: 'bg-red-100 text-red-600'
										}`}>
										{transaction.type === 'credit' ? (
											<Plus className="w-5 h-5" />
										) : (
											<Minus className="w-5 h-5" />
										)}
									</div>
									<div>
										<p className="font-medium text-gray-900">{transaction.description}</p>
										<p className="text-sm text-gray-500">{formatDate(transaction.date)}</p>
									</div>
								</div>
								<div className="text-right">
									<p className={`font-semibold ${transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
										}`}>
										{transaction.type === 'credit' ? '+' : ''}
										{formatPrice(transaction.amount, transaction.currency)}
									</p>
									<Badge variant="secondary" className="text-xs">
										{transaction.status}
									</Badge>
								</div>
							</div>
						))}
					</div>
				</CardContent>
			</Card>

			{/* Top Up Modal */}
			{isTopUpModalOpen && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
					<Card className="w-full max-w-md">
						<CardHeader>
							<CardTitle>Top Up Balance</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="space-y-2">
								<Label htmlFor="amount">Amount (USD)</Label>
								<Input
									id="amount"
									type="number"
									placeholder="Enter amount"
									value={topUpAmount}
									onChange={(e) => setTopUpAmount(e.target.value)}
								/>
							</div>
							<div className="flex gap-2">
								<Button
									onClick={() => setTopUpAmount('50')}
									variant="outline"
									size="sm"
								>
									$50
								</Button>
								<Button
									onClick={() => setTopUpAmount('100')}
									variant="outline"
									size="sm"
								>
									$100
								</Button>
								<Button
									onClick={() => setTopUpAmount('250')}
									variant="outline"
									size="sm"
								>
									$250
								</Button>
								<Button
									onClick={() => setTopUpAmount('500')}
									variant="outline"
									size="sm"
								>
									$500
								</Button>
							</div>
							<div className="flex gap-2">
								<Button
									onClick={handleTopUp}
									className="flex-1"
									disabled={!topUpAmount || parseFloat(topUpAmount) <= 0}
								>
									Top Up
								</Button>
								<Button
									onClick={() => setIsTopUpModalOpen(false)}
									variant="outline"
									className="flex-1"
								>
									Cancel
								</Button>
							</div>
						</CardContent>
					</Card>
				</div>
			)}
		</div>
	)
}

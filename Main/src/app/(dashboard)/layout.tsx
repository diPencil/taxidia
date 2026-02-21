'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useUserStore } from '@/lib/stores/userStore'
import { useLogout } from '@/lib/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
	Home,
	Calendar,
	Wallet,
	User,
	LogOut,
	Menu,
	X,
	Bell,
	Settings
} from 'lucide-react'

interface DashboardLayoutProps {
	children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
	const [sidebarOpen, setSidebarOpen] = useState(false)
	const pathname = usePathname()
	const { user } = useUserStore()
	const logout = useLogout()

	const navigation = [
		{ name: 'Dashboard', href: '/dashboard', icon: Home },
		{ name: 'Bookings', href: '/dashboard/bookings', icon: Calendar },
		{ name: 'Balance', href: '/dashboard/balance', icon: Wallet },
		{ name: 'Profile', href: '/dashboard/profile', icon: User },
	]

	const handleLogout = () => {
		logout.mutate()
	}

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Mobile sidebar */}
			<div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
				<div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
				<div className="fixed inset-y-0 left-0 flex w-64 flex-col bg-white shadow-xl">
					<div className="flex h-16 items-center justify-between px-4">
						<h1 className="text-xl font-bold text-indigo-600">Taxidia</h1>
						<button
							onClick={() => setSidebarOpen(false)}
							className="text-gray-500 hover:text-gray-700"
						>
							<X className="w-6 h-6" />
						</button>
					</div>
					<nav className="flex-1 px-4 py-4">
						<div className="space-y-1">
							{navigation.map((item) => {
								const isActive = pathname === item.href
								return (
									<Link
										key={item.name}
										href={item.href}
										className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
												? 'bg-indigo-100 text-indigo-700'
												: 'text-gray-700 hover:bg-gray-100'
											}`}
										onClick={() => setSidebarOpen(false)}
									>
										<item.icon className="w-5 h-5" />
										{item.name}
									</Link>
								)
							})}
						</div>
					</nav>
				</div>
			</div>

			{/* Desktop sidebar */}
			<div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
				<div className="flex flex-col flex-grow bg-white shadow-lg">
					<div className="flex h-16 items-center px-4">
						<h1 className="text-xl font-bold text-indigo-600">Taxidia</h1>
					</div>
					<nav className="flex-1 px-4 py-4">
						<div className="space-y-1">
							{navigation.map((item) => {
								const isActive = pathname === item.href
								return (
									<Link
										key={item.name}
										href={item.href}
										className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
												? 'bg-indigo-100 text-indigo-700'
												: 'text-gray-700 hover:bg-gray-100'
											}`}
									>
										<item.icon className="w-5 h-5" />
										{item.name}
									</Link>
								)
							})}
						</div>
					</nav>
				</div>
			</div>

			{/* Main content */}
			<div className="lg:pl-64">
				{/* Top bar */}
				<div className="sticky top-0 z-40 bg-white shadow-sm">
					<div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
						<div className="flex items-center">
							<button
								onClick={() => setSidebarOpen(true)}
								className="text-gray-500 hover:text-gray-700 lg:hidden"
							>
								<Menu className="w-6 h-6" />
							</button>
						</div>

						<div className="flex items-center gap-4">
							<button className="text-gray-500 hover:text-gray-700">
								<Bell className="w-5 h-5" />
							</button>

							<div className="flex items-center gap-3">
								<div className="text-right">
									<p className="text-sm font-medium text-gray-900">{user?.name}</p>
									<p className="text-xs text-gray-500">{user?.email}</p>
								</div>
								<div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
									<span className="text-sm font-medium text-indigo-600">
										{user?.name?.charAt(0)}
									</span>
								</div>
							</div>

							<Button
								variant="outline"
								size="sm"
								onClick={handleLogout}
								disabled={logout.isPending}
							>
								<LogOut className="w-4 h-4 mr-2" />
								Logout
							</Button>
						</div>
					</div>
				</div>

				{/* Page content */}
				<main className="p-4 sm:p-6 lg:p-8">
					{children}
				</main>
			</div>
		</div>
	)
}

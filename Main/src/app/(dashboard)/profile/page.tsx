'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useUserStore } from '@/lib/stores/userStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
	User,
	Mail,
	Phone,
	Shield,
	Key,
	Save,
	Edit,
	Check,
	X
} from 'lucide-react'

const profileSchema = z.object({
	name: z.string().min(1, 'Name is required'),
	email: z.string().email('Invalid email address'),
	phone: z.string().min(1, 'Phone is required'),
})

const passwordSchema = z.object({
	currentPassword: z.string().min(1, 'Current password is required'),
	newPassword: z.string().min(8, 'Password must be at least 8 characters'),
	confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
	message: "Passwords don't match",
	path: ["confirmPassword"],
})

type ProfileData = z.infer<typeof profileSchema>
type PasswordData = z.infer<typeof passwordSchema>

export default function ProfilePage() {
	const [isEditing, setIsEditing] = useState(false)
	const [isChangingPassword, setIsChangingPassword] = useState(false)
	const [isSaving, setIsSaving] = useState(false)

	const { user } = useUserStore()

	const profileForm = useForm<ProfileData>({
		resolver: zodResolver(profileSchema),
		defaultValues: {
			name: user?.name || '',
			email: user?.email || '',
			phone: user?.phone || '',
		},
	})

	const passwordForm = useForm<PasswordData>({
		resolver: zodResolver(passwordSchema),
	})

	const onSubmitProfile = async (data: ProfileData) => {
		setIsSaving(true)
		try {
			// Update profile logic
			console.log('Update profile:', data)
			setIsEditing(false)
		} catch (error) {
			console.error('Update failed:', error)
		} finally {
			setIsSaving(false)
		}
	}

	const onSubmitPassword = async (data: PasswordData) => {
		setIsSaving(true)
		try {
			// Change password logic
			console.log('Change password:', data)
			setIsChangingPassword(false)
			passwordForm.reset()
		} catch (error) {
			console.error('Password change failed:', error)
		} finally {
			setIsSaving(false)
		}
	}

	const handleCancel = () => {
		setIsEditing(false)
		setIsChangingPassword(false)
		profileForm.reset()
		passwordForm.reset()
	}

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
					<p className="text-gray-600 mt-2">
						Manage your account information and preferences
					</p>
				</div>
				<div className="mt-4 sm:mt-0">
					{!isEditing ? (
						<Button onClick={() => setIsEditing(true)}>
							<Edit className="w-4 h-4 mr-2" />
							Edit Profile
						</Button>
					) : (
						<div className="flex gap-2">
							<Button
								onClick={profileForm.handleSubmit(onSubmitProfile)}
								disabled={isSaving}
							>
								<Save className="w-4 h-4 mr-2" />
								{isSaving ? 'Saving...' : 'Save Changes'}
							</Button>
							<Button variant="outline" onClick={handleCancel}>
								<X className="w-4 h-4 mr-2" />
								Cancel
							</Button>
						</div>
					)}
				</div>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Profile Information */}
				<div className="lg:col-span-2">
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<User className="w-5 h-5" />
								Personal Information
							</CardTitle>
						</CardHeader>
						<CardContent className="space-y-6">
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<div className="space-y-2">
									<Label htmlFor="name">Full Name</Label>
									<Input
										id="name"
										{...profileForm.register('name')}
										disabled={!isEditing}
										className={profileForm.formState.errors.name ? 'border-red-500' : ''}
									/>
									{profileForm.formState.errors.name && (
										<p className="text-sm text-red-500">
											{profileForm.formState.errors.name.message}
										</p>
									)}
								</div>

								<div className="space-y-2">
									<Label htmlFor="email">Email Address</Label>
									<Input
										id="email"
										type="email"
										{...profileForm.register('email')}
										disabled={!isEditing}
										className={profileForm.formState.errors.email ? 'border-red-500' : ''}
									/>
									{profileForm.formState.errors.email && (
										<p className="text-sm text-red-500">
											{profileForm.formState.errors.email.message}
										</p>
									)}
								</div>
							</div>

							<div className="space-y-2">
								<Label htmlFor="phone">Phone Number</Label>
								<Input
									id="phone"
									type="tel"
									{...profileForm.register('phone')}
									disabled={!isEditing}
									className={profileForm.formState.errors.phone ? 'border-red-500' : ''}
								/>
								{profileForm.formState.errors.phone && (
									<p className="text-sm text-red-500">
										{profileForm.formState.errors.phone.message}
									</p>
								)}
							</div>
						</CardContent>
					</Card>

					{/* Security Settings */}
					<Card className="mt-6">
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<Shield className="w-5 h-5" />
								Security Settings
							</CardTitle>
						</CardHeader>
						<CardContent className="space-y-6">
							{!isChangingPassword ? (
								<div className="flex items-center justify-between">
									<div>
										<h4 className="font-medium text-gray-900">Password</h4>
										<p className="text-sm text-gray-600">Last changed 3 months ago</p>
									</div>
									<Button
										variant="outline"
										onClick={() => setIsChangingPassword(true)}
									>
										<Key className="w-4 h-4 mr-2" />
										Change Password
									</Button>
								</div>
							) : (
								<form onSubmit={passwordForm.handleSubmit(onSubmitPassword)} className="space-y-4">
									<div className="space-y-2">
										<Label htmlFor="currentPassword">Current Password</Label>
										<Input
											id="currentPassword"
											type="password"
											{...passwordForm.register('currentPassword')}
											className={passwordForm.formState.errors.currentPassword ? 'border-red-500' : ''}
										/>
										{passwordForm.formState.errors.currentPassword && (
											<p className="text-sm text-red-500">
												{passwordForm.formState.errors.currentPassword.message}
											</p>
										)}
									</div>

									<div className="space-y-2">
										<Label htmlFor="newPassword">New Password</Label>
										<Input
											id="newPassword"
											type="password"
											{...passwordForm.register('newPassword')}
											className={passwordForm.formState.errors.newPassword ? 'border-red-500' : ''}
										/>
										{passwordForm.formState.errors.newPassword && (
											<p className="text-sm text-red-500">
												{passwordForm.formState.errors.newPassword.message}
											</p>
										)}
									</div>

									<div className="space-y-2">
										<Label htmlFor="confirmPassword">Confirm New Password</Label>
										<Input
											id="confirmPassword"
											type="password"
											{...passwordForm.register('confirmPassword')}
											className={passwordForm.formState.errors.confirmPassword ? 'border-red-500' : ''}
										/>
										{passwordForm.formState.errors.confirmPassword && (
											<p className="text-sm text-red-500">
												{passwordForm.formState.errors.confirmPassword.message}
											</p>
										)}
									</div>

									<div className="flex gap-2">
										<Button type="submit" disabled={isSaving}>
											<Check className="w-4 h-4 mr-2" />
											{isSaving ? 'Saving...' : 'Save Password'}
										</Button>
										<Button type="button" variant="outline" onClick={handleCancel}>
											<X className="w-4 h-4 mr-2" />
											Cancel
										</Button>
									</div>
								</form>
							)}
						</CardContent>
					</Card>
				</div>

				{/* Account Summary */}
				<div className="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle>Account Summary</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="text-center">
								<div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
									<span className="text-2xl font-bold text-indigo-600">
										{user?.name?.charAt(0)}
									</span>
								</div>
								<h3 className="font-semibold text-gray-900">{user?.name}</h3>
								<p className="text-sm text-gray-600">{user?.email}</p>
							</div>

							<Separator />

							<div className="space-y-3">
								<div className="flex items-center justify-between">
									<span className="text-sm text-gray-600">Account Type</span>
									<Badge variant="secondary">{user?.role}</Badge>
								</div>

								<div className="flex items-center justify-between">
									<span className="text-sm text-gray-600">Member Since</span>
									<span className="text-sm text-gray-900">Jan 2024</span>
								</div>

								<div className="flex items-center justify-between">
									<span className="text-sm text-gray-600">Total Bookings</span>
									<span className="text-sm text-gray-900">12</span>
								</div>
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Account Status</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="flex items-center gap-2">
								<div className="w-2 h-2 bg-green-500 rounded-full"></div>
								<span className="text-sm text-gray-900">Account Active</span>
							</div>

							<div className="flex items-center gap-2">
								<div className="w-2 h-2 bg-green-500 rounded-full"></div>
								<span className="text-sm text-gray-900">Email Verified</span>
							</div>

							<div className="flex items-center gap-2">
								<div className="w-2 h-2 bg-green-500 rounded-full"></div>
								<span className="text-sm text-gray-900">Phone Verified</span>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	)
}

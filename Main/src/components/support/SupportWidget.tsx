'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, X, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useTickets } from '@/lib/hooks/useSupport'
import { useUser } from '@/lib/hooks/useAuth'
import { SupportTicketList } from './SupportTicketList'
import { CreateTicketForm } from './CreateTicketForm'

export function SupportWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const { user, isAuthenticated } = useUser()
  const { data: ticketsData, isLoading } = useTickets()

  // Calculate unread count
  const unreadCount = ticketsData?.data?.data?.reduce((count: number, ticket: any) => {
    return count + (ticket.unread_message_count || 0)
  }, 0) || 0

  // Don't show widget if user is not authenticated
  if (!isAuthenticated) {
    return null
  }

  return (
    <>
      {/* Floating Support Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 bg-blue-600 hover:bg-blue-700"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
          {unreadCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 h-6 w-6 rounded-full flex items-center justify-center text-xs"
            >
              {unreadCount > 99 ? '99+' : unreadCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Support Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl h-[80vh] flex flex-col p-0">
          <DialogHeader className="p-6 pb-4 border-b">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-xl font-semibold">
                Support Center
              </DialogTitle>
              <div className="flex items-center gap-2">
                <Button
                  onClick={() => setShowCreateForm(true)}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New Ticket
                </Button>
                <Button
                  onClick={() => setIsOpen(false)}
                  variant="ghost"
                  size="icon"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </DialogHeader>

          <div className="flex-1 overflow-hidden">
            {showCreateForm ? (
              <CreateTicketForm
                onSuccess={() => {
                  setShowCreateForm(false)
                  setIsOpen(false)
                }}
                onCancel={() => setShowCreateForm(false)}
              />
            ) : (
              <SupportTicketList />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

"use client";

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import {
  MessageCircle,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTickets } from "@/lib/hooks/useSupport";
import { SupportTicketThread } from "./SupportTicketThread";

const statusConfig = {
  open: {
    icon: AlertCircle,
    color: "bg-red-100 text-red-800",
    label: "Open",
  },
  in_progress: {
    icon: Clock,
    color: "bg-yellow-100 text-yellow-800",
    label: "In Progress",
  },
  resolved: {
    icon: CheckCircle,
    color: "bg-green-100 text-green-800",
    label: "Resolved",
  },
  closed: {
    icon: XCircle,
    color: "bg-gray-100 text-gray-800",
    label: "Closed",
  },
};

const priorityConfig = {
  low: { color: "bg-green-100 text-green-800", label: "Low" },
  medium: { color: "bg-yellow-100 text-yellow-800", label: "Medium" },
  high: { color: "bg-orange-100 text-orange-800", label: "High" },
  urgent: { color: "bg-red-100 text-red-800", label: "Urgent" },
};

export function SupportTicketList() {
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const {
    data: ticketsData,
    isLoading,
    error,
  } = useTickets({ status: statusFilter || undefined });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading tickets...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Failed to load tickets</p>
        </div>
      </div>
    );
  }

  const tickets = ticketsData?.data?.data || [];

  if (selectedTicketId) {
    return (
      <SupportTicketThread
        ticketId={selectedTicketId}
        onBack={() => setSelectedTicketId(null)}
      />
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Filters */}
      <div className="p-1 md:p-6 border-b overflow-x-auto scrollbar-hide">
        <div className="flex gap-2">
          <Button
            variant={statusFilter === "" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("")}
          >
            All
          </Button>
          {Object.entries(statusConfig).map(([status, config]) => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(status)}
            >
              {config.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Tickets List */}
      <ScrollArea className="flex-1">
        <div className="py-2 px-1 md:px-6 md:py-4 space-y-2 md:space-y-4">
          {tickets.length === 0 ? (
            <div className="text-center py-12">
              <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No tickets found
              </h3>
              <p className="text-gray-600">
                You haven't created any support tickets yet.
              </p>
            </div>
          ) : (
            tickets.map((ticket: any) => {
              const StatusIcon =
                statusConfig[ticket.status as keyof typeof statusConfig]
                  ?.icon || AlertCircle;
              const statusColor =
                statusConfig[ticket.status as keyof typeof statusConfig]
                  ?.color || "bg-gray-100 text-gray-800";
              const priorityColor =
                priorityConfig[ticket.priority as keyof typeof priorityConfig]
                  ?.color || "bg-gray-100 text-gray-800";
              const priorityLabel =
                priorityConfig[ticket.priority as keyof typeof priorityConfig]
                  ?.label || "Unknown";

              return (
                <Card
                  key={ticket.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setSelectedTicketId(ticket.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">
                          {ticket.subject}
                        </CardTitle>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {ticket.description}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className={statusColor}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {statusConfig[
                            ticket.status as keyof typeof statusConfig
                          ]?.label || ticket.status}
                        </Badge>
                        <Badge variant="outline" className={priorityColor}>
                          {priorityLabel}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>#{ticket.ticket_number}</span>
                      <div className="flex items-center gap-4">
                        <span>
                          {formatDistanceToNow(new Date(ticket.created_at), {
                            addSuffix: true,
                          })}
                        </span>
                        {ticket.unread_message_count > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {ticket.unread_message_count} new
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

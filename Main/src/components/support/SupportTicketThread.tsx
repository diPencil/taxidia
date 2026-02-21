"use client";

import { useState, useEffect, useRef } from "react";
import { formatDistanceToNow } from "date-fns";
import { ArrowLeft, Send, Paperclip, User, Bot, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import {
  useTicket,
  useAddMessage,
  useMarkAsRead,
} from "@/lib/hooks/useSupport";
import { useEcho } from "@/lib/hooks/useEcho";

interface SupportTicketThreadProps {
  ticketId: number;
  onBack: () => void;
}

const senderConfig = {
  customer: { icon: User, color: "bg-blue-100 text-blue-800", label: "You" },
  agent: { icon: Shield, color: "bg-green-100 text-green-800", label: "Agent" },
  staff: { icon: Shield, color: "bg-green-100 text-green-800", label: "Staff" },
  system: { icon: Bot, color: "bg-gray-100 text-gray-800", label: "System" },
};

export function SupportTicketThread({
  ticketId,
  onBack,
}: SupportTicketThreadProps) {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { data: ticketData, isLoading } = useTicket(ticketId);
  const addMessage = useAddMessage();
  const markAsRead = useMarkAsRead();
  const { subscribeToTicket } = useEcho();

  const ticket = ticketData?.data?.ticket;
  const messages = ticket?.messages || [];

  // Scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages.length]);

  // Mark ticket as read when component mounts
  useEffect(() => {
    if (ticket) {
      markAsRead.mutate(ticketId);
    }
  }, [ticketId, ticket]);

  // Subscribe to real-time updates
  useEffect(() => {
    if (ticket) {
      const unsubscribe = subscribeToTicket(ticketId, (newMessage) => {
        // The query will automatically refetch due to invalidation
        scrollToBottom();
      });
      return unsubscribe;
    }
  }, [ticketId, ticket, subscribeToTicket]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await addMessage.mutateAsync({
        ticketId,
        data: { message: message.trim() },
      });
      setMessage("");
    } catch (error) {
      // Error is handled by the mutation
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading conversation...</p>
        </div>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-gray-600">Ticket not found</p>
          <Button onClick={onBack} className="mt-4">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col w-full md:w-4/6 m-auto shadow-sm rounded-lg py-2 px-1 md:pt-6 md:pb-2 md:px-4">
      {/* Header */}
      <CardHeader className="border-b p-0 md:p-2">
        <div className="flex items-center gap-2 md:gap-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1">
            <CardTitle className="text-lg">{ticket.subject}</CardTitle>
            <p className="text-sm text-gray-600">#{ticket.ticket_number}</p>
          </div>
          <Badge variant="outline">
            {ticket.status.replace("_", " ").toUpperCase()}
          </Badge>
        </div>
      </CardHeader>

      {/* Messages */}
      <ScrollArea className="flex-1 py-2 px-1 md:p-6">
        <div className="space-y-2 md:space-y-4">
          {messages.map((msg: any) => {
            const senderInfo =
              senderConfig[msg.sender_type as keyof typeof senderConfig] ||
              senderConfig.customer;
            const SenderIcon = senderInfo.icon;
            const isFromUser = msg.sender_type === "customer";

            return (
              <div
                key={msg.id}
                className={`flex ${
                  isFromUser ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] ${
                    isFromUser ? "order-2" : "order-1"
                  }`}
                >
                  <div className="flex items-center gap-1 mb-1">
                    <SenderIcon className="h-4 w-4" />
                    <span className="text-sm font-medium">
                      {senderInfo.label}
                    </span>
                    <span className="text-xs text-gray-500">
                      {formatDistanceToNow(new Date(msg.created_at), {
                        addSuffix: true,
                      })}
                    </span>
                  </div>
                  <Card
                    className={`${
                      isFromUser ? "bg-blue-600 text-white" : "bg-primary text-white"
                    }`}
                  >
                    <CardContent className="py-1 px-3 md:p-3">
                      <p className="whitespace-pre-wrap">{msg.message}</p>
                      {msg.attachments && msg.attachments.length > 0 && (
                        <div className="mt-2 flex items-center gap-2">
                          <Paperclip className="h-4 w-4" />
                          <span className="text-sm">
                            {msg.attachments.length} attachment(s)
                          </span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Message Input */}
      <div className="border-t md:p-6">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 min-h-[40px] max-h-[120px] resize-none"
            disabled={isSubmitting || ticket.status === "closed"}
          />
          <Button
            type="submit"
            disabled={
              !message.trim() || isSubmitting || ticket.status === "closed"
            }
            className="self-end"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
        {ticket.status === "closed" && (
          <p className="text-sm text-gray-500 mt-2">
            This ticket is closed. You cannot send new messages.
          </p>
        )}
      </div>
    </div>
  );
}

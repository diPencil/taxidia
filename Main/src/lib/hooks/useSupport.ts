import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  supportApi,
  Ticket,
  CreateTicketData,
  AddMessageData,
  TicketFilters,
} from "../api/support";
import { toast } from "sonner";

const MOCK = process.env.NEXT_PUBLIC_SUPPORT_MOCK !== "0";

export const useTickets = (filters: TicketFilters = {}) => {
  return useQuery({
    queryKey: ["support", "tickets", filters],
    queryFn: () => supportApi.getTickets(filters),
    staleTime: 30000, // 30 seconds
  });
};

export const useTicket = (ticketId: number) => {
  return useQuery({
    queryKey: ["support", "tickets", ticketId],
    queryFn: () => supportApi.getTicket(ticketId),
    enabled: !!ticketId,
  });
};

export const useCreateTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTicketData) => supportApi.createTicket(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["support", "tickets"] });
      toast.success("Support ticket created successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to create support ticket");
    },
  });
};

export const useAddMessage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      ticketId,
      data,
    }: {
      ticketId: number;
      data: AddMessageData;
    }) => supportApi.addMessage(ticketId, data),
    onSuccess: (_, { ticketId, data }) => {
      if (MOCK) {
        // Optimistic update for mock mode
        queryClient.setQueryData<any>(
          ["support", "tickets", ticketId],
          (prev: any) => {
            if (!prev?.data?.ticket) return prev;
            const ticket = prev.data.ticket;
            const now = new Date().toISOString();
            const newMessage = {
              id: Math.random(),
              ticket_id: ticketId,
              sender_type: "customer" as const,
              message: data.message,
              is_internal: false,
              created_at: now,
              attachments: data.attachments || [],
              sender: { id: 101, name: "You", email: "user@example.com" },
            };
            return {
              data: {
                ticket: {
                  ...ticket,
                  messages: [...(ticket.messages || []), newMessage],
                },
              },
            };
          }
        );
        return;
      }
      queryClient.invalidateQueries({
        queryKey: ["support", "tickets", ticketId],
      });
      queryClient.invalidateQueries({ queryKey: ["support", "tickets"] });
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to send message");
    },
  });
};

export const useMarkAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ticketId: number) => supportApi.markAsRead(ticketId),
    onSuccess: (_, ticketId) => {
      queryClient.invalidateQueries({
        queryKey: ["support", "tickets", ticketId],
      });
      queryClient.invalidateQueries({ queryKey: ["support", "tickets"] });
    },
  });
};

export const useSupportStatistics = () => {
  return useQuery({
    queryKey: ["support", "statistics"],
    queryFn: () => supportApi.getStatistics(),
    staleTime: 60000, // 1 minute
  });
};

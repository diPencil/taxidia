import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supportApi } from "../api/support";
import type {
  Ticket,
  TicketFilters,
  AssignTicketData,
  CloseTicketData,
  AddMessageData,
} from "../api/support";
import { useToast } from "../../hooks/use-toast";

const MOCK = (import.meta as any).env?.VITE_SUPPORT_MOCK !== "0";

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

export const useAssignTicket = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({
      ticketId,
      data,
    }: {
      ticketId: number;
      data: AssignTicketData;
    }) => supportApi.assignTicket(ticketId, data),
    onSuccess: (_, { ticketId }) => {
      queryClient.invalidateQueries({
        queryKey: ["support", "tickets", ticketId],
      });
      queryClient.invalidateQueries({ queryKey: ["support", "tickets"] });
      toast({
        title: "Ticket Assigned",
        description: "Ticket has been assigned successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to assign ticket",
        variant: "destructive",
      });
    },
  });
};

export const useCloseTicket = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({
      ticketId,
      data,
    }: {
      ticketId: number;
      data: CloseTicketData;
    }) => supportApi.closeTicket(ticketId, data),
    onSuccess: (_, { ticketId }) => {
      queryClient.invalidateQueries({
        queryKey: ["support", "tickets", ticketId],
      });
      queryClient.invalidateQueries({ queryKey: ["support", "tickets"] });
      toast({
        title: "Ticket Closed",
        description: "Ticket has been closed successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to close ticket",
        variant: "destructive",
      });
    },
  });
};

export const useAddMessage = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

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
          (prev) => {
            if (!prev?.data?.ticket) return prev;
            const ticket = prev.data.ticket;
            const now = new Date().toISOString();
            const newMessage = {
              id: Math.random(),
              ticket_id: ticketId,
              sender_type: "staff" as const,
              message: data.message,
              is_internal: !!data.is_internal,
              created_at: now,
              attachments: data.attachments || [],
              sender: { id: 301, name: "Agent Bob", email: "bob@taxidia.com" },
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
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      });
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

import { apiClient } from "./client";

const MOCK = import.meta.env.VITE_SUPPORT_MOCK !== "0";

export interface Ticket {
  id: number;
  ticket_number: string;
  subject: string;
  description: string;
  status: "open" | "in_progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high" | "urgent";
  requester_name: string;
  requester_email: string;
  requester_type: "customer" | "agent" | "guest";
  assigned_to?: {
    id: number;
    name: string;
    email: string;
  };
  created_at: string;
  updated_at: string;
  messages?: TicketMessage[];
  unread_message_count?: number;
}

export interface TicketMessage {
  id: number;
  ticket_id: number;
  sender_id?: number;
  sender_type: "customer" | "agent" | "staff" | "system";
  message: string;
  attachments?: string[];
  is_internal: boolean;
  created_at: string;
  sender?: {
    id: number;
    name: string;
    email: string;
  };
}

export interface TicketFilters {
  status?: string;
  priority?: string;
  assigned_to?: number;
  search?: string;
  date_from?: string;
  date_to?: string;
  page?: number;
  per_page?: number;
}

export interface AssignTicketData {
  staff_id: number;
}

export interface CloseTicketData {
  reason?: string;
}

export interface AddMessageData {
  message: string;
  attachments?: string[];
  is_internal?: boolean;
}

export const supportApi = {
  // Get all tickets for agents
  getTickets: async (filters: TicketFilters = {}) => {
    if (MOCK) {
      const now = new Date().toISOString();
      const tickets: Ticket[] = [
        {
          id: 10,
          ticket_number: "TXD-20251028-0100",
          subject: "Booking not found",
          description: "User reports missing booking after payment",
          status: "open",
          priority: "high",
          requester_name: "John Doe",
          requester_email: "john@example.com",
          requester_type: "customer",
          created_at: now,
          updated_at: now,
          messages: [],
          unread_message_count: 2,
        },
        {
          id: 11,
          ticket_number: "TXD-20251028-0101",
          subject: "Refund request",
          description: "Refund accidental purchase",
          status: "in_progress",
          priority: "medium",
          requester_name: "Jane Smith",
          requester_email: "jane@example.com",
          requester_type: "customer",
          created_at: now,
          updated_at: now,
          messages: [],
          unread_message_count: 0,
        },
      ];
      return { data: { data: tickets } } as any;
    }
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        params.append(key, value.toString());
      }
    });
    const queryString = params.toString();
    return apiClient.get(
      `/backoffice/support/tickets${queryString ? `?${queryString}` : ""}`
    );
  },

  // Get a specific ticket
  getTicket: async (ticketId: number) => {
    if (MOCK) {
      const now = new Date().toISOString();
      const ticket: Ticket = {
        id: ticketId,
        ticket_number: "TXD-20251028-0100",
        subject: "Booking not found",
        description: "User reports missing booking after payment",
        status: "open",
        priority: "high",
        requester_name: "John Doe",
        requester_email: "john@example.com",
        requester_type: "customer",
        created_at: now,
        updated_at: now,
        messages: [
          {
            id: 21,
            ticket_id: ticketId,
            sender_id: 101,
            sender_type: "customer",
            message: "Can someone help me?",
            is_internal: false,
            created_at: now,
            attachments: [],
            sender: { id: 101, name: "John Doe", email: "john@example.com" },
          },
          {
            id: 22,
            ticket_id: ticketId,
            sender_id: 301,
            sender_type: "staff",
            message: "Looking into this now.",
            is_internal: false,
            created_at: now,
            attachments: [],
            sender: { id: 301, name: "Agent Bob", email: "bob@taxidia.com" },
          },
        ],
        unread_message_count: 0,
      };
      return { data: { ticket } } as any;
    }
    return apiClient.get(`/backoffice/support/tickets/${ticketId}`);
  },

  // Assign ticket to staff member
  assignTicket: async (ticketId: number, data: AssignTicketData) => {
    if (MOCK) {
      return { data: { success: true } } as any;
    }
    return apiClient.post(
      `/backoffice/support/tickets/${ticketId}/assign`,
      data
    );
  },

  // Close ticket
  closeTicket: async (ticketId: number, data: CloseTicketData = {}) => {
    if (MOCK) {
      return { data: { success: true } } as any;
    }
    return apiClient.post(
      `/backoffice/support/tickets/${ticketId}/close`,
      data
    );
  },

  // Add a message to a ticket
  addMessage: async (ticketId: number, data: AddMessageData) => {
    if (MOCK) {
      return { data: { success: true } } as any;
    }
    return apiClient.post(
      `/backoffice/support/tickets/${ticketId}/messages`,
      data
    );
  },

  // Get ticket statistics
  getStatistics: async () => {
    return apiClient.get("/backoffice/support/tickets/statistics");
  },
};

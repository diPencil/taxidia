import { apiClient } from "./client";

const MOCK = process.env.NEXT_PUBLIC_SUPPORT_MOCK !== "0";

export interface Ticket {
  id: number;
  ticket_number: string;
  subject: string;
  description: string;
  status: "open" | "in_progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high" | "urgent";
  requester_name: string;
  requester_email: string;
  assigned_to?: {
    id: number;
    name: string;
    email: string;
  };
  created_at: string;
  updated_at: string;
  messages?: TicketMessage[];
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

export interface CreateTicketData {
  subject: string;
  description: string;
  priority?: "low" | "medium" | "high" | "urgent";
}

export interface AddMessageData {
  message: string;
  attachments?: string[];
}

export interface TicketFilters {
  status?: string;
  priority?: string;
  search?: string;
  page?: number;
  per_page?: number;
}

export const supportApi = {
  // Get all tickets for the authenticated user
  getTickets: async (filters: TicketFilters = {}) => {
    if (MOCK) {
      const now = new Date().toISOString();
      const tickets: Ticket[] = [
        {
          id: 1,
          ticket_number: "TXD-20251028-0001",
          subject: "Issue with my booking",
          description: "Payment went through but booking not showing",
          status: "open",
          priority: "high",
          requester_name: "John Doe",
          requester_email: "john@example.com",
          created_at: now,
          updated_at: now,
          messages: [
            {
              id: 11,
              ticket_id: 1,
              sender_id: 101,
              sender_type: "customer",
              message: "Hello, I need help with my booking.",
              is_internal: false,
              created_at: now,
              attachments: [],
              sender: { id: 101, name: "John Doe", email: "john@example.com" },
            },
            {
              id: 12,
              ticket_id: 1,
              sender_id: 201,
              sender_type: "staff",
              message: "Hi John, I am checking this now for you.",
              is_internal: false,
              created_at: now,
              attachments: [],
              sender: {
                id: 201,
                name: "Agent Alice",
                email: "alice@taxidia.com",
              },
            },
          ],
        },
        {
          id: 2,
          ticket_number: "TXD-20251028-0002",
          subject: "Refund request",
          description: "Need to refund an accidental purchase",
          status: "in_progress",
          priority: "medium",
          requester_name: "Jane Smith",
          requester_email: "jane@example.com",
          created_at: now,
          updated_at: now,
          messages: [],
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
      `/support/tickets${queryString ? `?${queryString}` : ""}`
    );
  },

  // Get a specific ticket
  getTicket: async (ticketId: number) => {
    if (MOCK) {
      const now = new Date().toISOString();
      const ticket: Ticket = {
        id: ticketId,
        ticket_number: "TXD-20251028-0001",
        subject: "Issue with my booking",
        description: "Payment went through but booking not showing",
        status: "open",
        priority: "high",
        requester_name: "John Doe",
        requester_email: "john@example.com",
        created_at: now,
        updated_at: now,
        messages: [
          {
            id: 11,
            ticket_id: ticketId,
            sender_id: 101,
            sender_type: "customer",
            message: "Hello, I need help with my booking.",
            is_internal: false,
            created_at: now,
            attachments: [],
            sender: { id: 101, name: "John Doe", email: "john@example.com" },
          },
          {
            id: 12,
            ticket_id: ticketId,
            sender_id: 201,
            sender_type: "staff",
            message: "Hi John, I am checking this now for you.",
            is_internal: false,
            created_at: now,
            attachments: [],
            sender: {
              id: 201,
              name: "Agent Alice",
              email: "alice@taxidia.com",
            },
          },
        ],
      };
      return { data: { ticket } } as any;
    }
    return apiClient.get(`/support/tickets/${ticketId}`);
  },

  // Create a new ticket
  createTicket: async (data: CreateTicketData) => {
    if (MOCK) {
      return { data: { success: true } } as any;
    }
    return apiClient.post("/support/tickets", data);
  },

  // Add a message to a ticket
  addMessage: async (ticketId: number, data: AddMessageData) => {
    if (MOCK) {
      return { data: { success: true } } as any;
    }
    return apiClient.post(`/support/tickets/${ticketId}/messages`, data);
  },

  // Mark ticket as read
  markAsRead: async (ticketId: number) => {
    return apiClient.post(`/support/tickets/${ticketId}/read`);
  },

  // Get ticket statistics
  getStatistics: async () => {
    return apiClient.get("/support/tickets/statistics");
  },
};

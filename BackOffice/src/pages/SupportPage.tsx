import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { useToast } from "../hooks/use-toast";
import {
  useTickets,
  useTicket,
  useAssignTicket,
  useCloseTicket,
  useAddMessage,
} from "../lib/hooks/useSupport";
import { useEcho } from "../lib/hooks/useEcho";
import {
  Search,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  CheckCheck,
  Download,
  User,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Message {
  id: number;
  sender_type: "customer" | "agent" | "staff" | "system";
  sender?: {
    id: number;
    name: string;
    email: string;
  };
  message: string;
  created_at: string;
  is_internal: boolean;
}

interface Conversation {
  id: number;
  ticket_number: string;
  subject: string;
  requester_name: string;
  requester_email: string;
  status: "open" | "in_progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high" | "urgent";
  assigned_to?: {
    id: number;
    name: string;
    email: string;
  };
  created_at: string;
  updated_at: string;
  unread_message_count?: number;
}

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

const cannedResponses = [
  "Thank you for contacting us. How can I help you today?",
  "I'd be happy to help you with that.",
  "Let me check that information for you.",
  "Your booking has been confirmed.",
  "Is there anything else I can help you with?",
];

export function SupportPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("open");
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [agentStatus, setAgentStatus] = useState<"online" | "away" | "busy">(
    "online"
  );
  const [showCannedResponses, setShowCannedResponses] = useState(false);
  const { subscribeToTicket, subscribeToAllTickets } = useEcho();

  // Convert activeTab to API filter
  const statusFilter = activeTab === "all" ? undefined : activeTab;

  // Fetch tickets
  const { data: ticketsData, isLoading: ticketsLoading } = useTickets({
    status: statusFilter,
    search: searchTerm || undefined,
  });

  // Fetch selected ticket details
  const { data: ticketData, isLoading: ticketLoading } = useTicket(
    selectedTicketId || 0
  );

  // Mutations
  const assignTicket = useAssignTicket();
  const closeTicket = useCloseTicket();
  const addMessage = useAddMessage();

  const tickets = ticketsData?.data?.data || [];
  const selectedTicket = ticketData?.data?.ticket;
  const messages = selectedTicket?.messages || [];

  // Real-time updates
  useEffect(() => {
    if (selectedTicketId) {
      const unsubscribe = subscribeToTicket(selectedTicketId, (newMessage) => {
        // The query will automatically refetch due to invalidation
      });
      return unsubscribe;
    }
  }, [selectedTicketId, subscribeToTicket]);

  // Subscribe to all tickets for new ticket notifications
  useEffect(() => {
    const unsubscribe = subscribeToAllTickets((newMessage) => {
      // Show notification for new messages
      toast({
        title: "New Message",
        description: `New message in ticket #${newMessage.ticket_id}`,
      });
    });
    return unsubscribe;
  }, [subscribeToAllTickets, toast]);

  const handleSendMessage = async () => {
    if (!messageInput.trim() || !selectedTicketId) return;

    try {
      await addMessage.mutateAsync({
        ticketId: selectedTicketId,
        data: { message: messageInput.trim() },
      });
      setMessageInput("");
    } catch (error) {
      // Error is handled by the mutation
    }
  };

  const handleAssignAgent = async (staffId: string) => {
    if (!selectedTicketId) return;

    try {
      await assignTicket.mutateAsync({
        ticketId: selectedTicketId,
        data: { staff_id: parseInt(staffId) },
      });
    } catch (error) {
      // Error is handled by the mutation
    }
  };

  const handleCloseTicket = async () => {
    if (!selectedTicketId) return;

    try {
      await closeTicket.mutateAsync({
        ticketId: selectedTicketId,
        data: { reason: "Closed by agent" },
      });
    } catch (error) {
      // Error is handled by the mutation
    }
  };

  const handleExportConversation = () => {
    toast({
      title: "Exporting Conversation",
      description: "Conversation history is being exported",
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-500";
      case "high":
        return "bg-yellow-500";
      default:
        return "bg-green-500";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500";
      case "away":
        return "bg-yellow-500";
      case "busy":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Support
          </h1>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base">
            Live chat with customers and agents
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-sm text-gray-600">Status:</span>
          <Select
            value={agentStatus}
            onValueChange={(value: "online" | "away" | "busy") =>
              setAgentStatus(value)
            }
          >
            <SelectTrigger className="w-32">
              <div className="flex items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${getStatusColor(
                    agentStatus
                  )}`}
                />
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="online">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  Online
                </div>
              </SelectItem>
              <SelectItem value="away">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  Away
                </div>
              </SelectItem>
              <SelectItem value="busy">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  Busy
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-200px)] sm:h-[calc(100vh-250px)]">
        {/* Left Sidebar - Conversation List */}
        <Card className="w-full lg:w-96 flex-shrink-0 flex flex-col max-h-[50vh] sm:max-h-[40vh] lg:max-h-full">
          <CardHeader className="pb-3">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="resolved">Resolved</TabsTrigger>
                <TabsTrigger value="all">All</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
            {/* Search */}
            <div className="px-4 pb-3">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto">
              {ticketsLoading ? (
                <div className="flex items-center justify-center p-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                </div>
              ) : tickets.length === 0 ? (
                <div className="text-center p-4 text-gray-500">
                  No tickets found
                </div>
              ) : (
                tickets.map((ticket: Conversation) => {
                  const StatusIcon =
                    statusConfig[ticket.status as keyof typeof statusConfig]
                      ?.icon || AlertCircle;
                  const statusColor =
                    statusConfig[ticket.status as keyof typeof statusConfig]
                      ?.color || "bg-gray-100 text-gray-800";
                  const priorityColor =
                    priorityConfig[
                      ticket.priority as keyof typeof priorityConfig
                    ]?.color || "bg-gray-100 text-gray-800";

                  return (
                    <button
                      key={ticket.id}
                      onClick={() => setSelectedTicketId(ticket.id)}
                      className={`w-full text-left p-3 border-b hover:bg-gray-50 transition-colors min-h-[70px] ${
                        selectedTicketId === ticket.id
                          ? "bg-primary/5 border-l-4 border-l-primary"
                          : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="relative">
                          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-sm font-medium text-indigo-600">
                              {ticket.requester_name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div
                            className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
                              priorityColor.split(" ")[0]
                            }`}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-sm truncate">
                              {ticket.requester_name}
                            </h4>
                            <span className="text-xs text-gray-500 flex-shrink-0">
                              {formatDistanceToNow(
                                new Date(ticket.created_at),
                                { addSuffix: true }
                              )}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 truncate mb-1">
                            {ticket.subject}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge className={`text-xs ${statusColor}`}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {
                                statusConfig[
                                  ticket.status as keyof typeof statusConfig
                                ]?.label
                              }
                            </Badge>
                            {ticket.unread_message_count &&
                              ticket.unread_message_count > 0 && (
                                <Badge className="bg-primary text-white text-xs">
                                  {ticket.unread_message_count} new
                                </Badge>
                              )}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>

        {/* Right Panel - Chat */}
        <Card className="flex-1 flex flex-col">
          {selectedTicket ? (
            <>
              {/* Chat Header */}
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-indigo-600">
                        {selectedTicket.requester_name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold">
                        {selectedTicket.requester_name}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span>{selectedTicket.requester_email}</span>
                        <span>•</span>
                        <span>#{selectedTicket.ticket_number}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Select onValueChange={handleAssignAgent}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Assign" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Agent 1</SelectItem>
                        <SelectItem value="2">Agent 2</SelectItem>
                        <SelectItem value="3">Agent 3</SelectItem>
                      </SelectContent>
                    </Select>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCloseTicket}
                    >
                      Close
                    </Button>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleExportConversation}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                {ticketLoading ? (
                  <div className="flex items-center justify-center p-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                  </div>
                ) : messages.length === 0 ? (
                  <div className="text-center text-gray-500 p-4">
                    No messages yet
                  </div>
                ) : (
                  messages.map((message: Message) => {
                    const isFromAgent =
                      message.sender_type === "agent" ||
                      message.sender_type === "staff";
                    const senderName =
                      message.sender?.name ||
                      (isFromAgent ? "Agent" : selectedTicket.requester_name);

                    return (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${
                          isFromAgent ? "flex-row-reverse" : ""
                        }`}
                      >
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="h-4 w-4 text-gray-600" />
                        </div>

                        <div
                          className={`flex flex-col ${
                            isFromAgent ? "items-end" : "items-start"
                          } max-w-[70%]`}
                        >
                          <div className="text-xs text-gray-500 mb-1">
                            {senderName} •{" "}
                            {formatDistanceToNow(new Date(message.created_at), {
                              addSuffix: true,
                            })}
                          </div>
                          <div
                            className={`px-4 py-2 rounded-lg ${
                              isFromAgent
                                ? "bg-primary text-white"
                                : "bg-gray-100 text-gray-900"
                            }`}
                          >
                            {message.message}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </CardContent>

              {/* Message Input */}
              <div className="border-t p-4">
                {showCannedResponses && (
                  <div className="mb-3 p-3 bg-gray-50 rounded-lg space-y-2">
                    <div className="text-xs font-semibold text-gray-700 mb-2">
                      Quick Responses
                    </div>
                    {cannedResponses.map((response, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setMessageInput(response);
                          setShowCannedResponses(false);
                        }}
                        className="block w-full text-left text-sm p-2 hover:bg-gray-100 rounded transition-colors"
                      >
                        {response}
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-2">
                  <div className="flex-1">
                    <Textarea
                      placeholder="Type your message..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={(e) =>
                        e.key === "Enter" && !e.shiftKey && handleSendMessage()
                      }
                      className="resize-none text-sm w-full min-h-[60px] max-h-[120px]"
                      disabled={selectedTicket.status === "closed"}
                    />
                  </div>

                  <div className="flex gap-1 justify-end sm:justify-start">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setShowCannedResponses(!showCannedResponses)
                      }
                      title="Canned responses"
                      className="hidden sm:inline-flex"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      title="Attach file"
                      className="hidden sm:inline-flex"
                    >
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      title="Emoji"
                      className="hidden sm:inline-flex"
                    >
                      <Smile className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={handleSendMessage}
                      size="sm"
                      className="w-full sm:w-auto"
                      disabled={
                        !messageInput.trim() ||
                        selectedTicket.status === "closed" ||
                        addMessage.isPending
                      }
                    >
                      {addMessage.isPending ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-1"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 sm:mr-1" />
                          <span className="hidden sm:inline">Send</span>
                        </>
                      )}
                    </Button>
                  </div>
                </div>
                {selectedTicket.status === "closed" && (
                  <p className="text-sm text-gray-500 mt-2">
                    This ticket is closed. You cannot send new messages.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              Select a conversation to start chatting
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import Echo from "laravel-echo";
import Pusher from "pusher-js";

// Extend window to include Pusher
declare global {
  interface Window {
    Pusher: typeof Pusher;
    Echo: Echo;
  }
}

// Initialize Pusher
if (typeof window !== "undefined" && !window.Pusher) {
  window.Pusher = Pusher;
}

// Initialize Echo
if (typeof window !== "undefined" && !window.Echo) {
  window.Echo = new Echo({
    broadcaster: "pusher",
    key: import.meta.env.VITE_PUSHER_APP_KEY || "your-pusher-key",
    cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER || "mt1",
    wsHost: import.meta.env.VITE_PUSHER_HOST || "ws.pusher.com",
    wsPort: import.meta.env.VITE_PUSHER_PORT || 80,
    wssPort: import.meta.env.VITE_PUSHER_PORT || 443,
    forceTLS: (import.meta.env.VITE_PUSHER_SCHEME || "https") === "https",
    enabledTransports: ["ws", "wss"],
    authEndpoint: `${
      import.meta.env.VITE_API_BASE || "http://localhost:8000/api"
    }/broadcasting/auth`,
    auth: {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("jwt_token")}`,
      },
    },
  });
}

export function useEcho() {
  const echoRef = useRef<Echo | null>(null);
  const MOCK = (import.meta as any).env?.VITE_SUPPORT_MOCK !== "0";

  useEffect(() => {
    if (typeof window !== "undefined" && window.Echo) {
      echoRef.current = window.Echo;
    }

    return () => {
      // Cleanup is handled by Echo's built-in cleanup
    };
  }, []);

  const subscribeToTicket = (
    ticketId: number,
    callback: (message: any) => void
  ) => {
    if (MOCK) return () => {};
    if (!echoRef.current) return () => {};

    const channel = echoRef.current.private(`support.ticket.${ticketId}`);

    channel.listen(".message.sent", (data: any) => {
      callback(data.message);
    });

    return () => {
      channel.stopListening(".message.sent");
      echoRef.current?.leave(`support.ticket.${ticketId}`);
    };
  };

  const subscribeToAllTickets = (callback: (message: any) => void) => {
    if (MOCK) return () => {};
    if (!echoRef.current) return () => {};

    const channel = echoRef.current.private("support.tickets");

    channel.listen(".message.sent", (data: any) => {
      callback(data.message);
    });

    return () => {
      channel.stopListening(".message.sent");
      echoRef.current?.leave("support.tickets");
    };
  };

  return {
    subscribeToTicket,
    subscribeToAllTickets,
    echo: echoRef.current,
  };
}

"use client";

import { useState } from "react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SupportTicketList } from "@/components/support/SupportTicketList";
import { CreateTicketForm } from "@/components/support/CreateTicketForm";

export default function ChatPage() {
  const [showCreateForm, setShowCreateForm] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-3">
          <Link href="/support">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Help Center
            </Button>
          </Link>
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2">
              <MessageCircle className="h-6 w-6 text-primary" />
              Live Chat Support
            </h1>
            <p className="text-muted-foreground text-sm md:text-base">
              Get instant help from our support team
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-3 mt-2 md:mt-0">
            <Button
              onClick={() => setShowCreateForm(true)}
              className="bg-primary"
            >
              <MessageCircle className="h-5 w-5 mr-2" />
              New Chat
            </Button>
          </div>
        </div>

        {showCreateForm ? (
          <CreateTicketForm
            onSuccess={() => {
              setShowCreateForm(false);
            }}
            onCancel={() => setShowCreateForm(false)}
          />
        ) : (
          <SupportTicketList />
        )}
      </div>
    </div>
  );
}

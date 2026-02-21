"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  MessageCircle,
  Mail,
  Phone,
  HelpCircle,
  CreditCard,
  User,
  Settings,
  Calendar,
  Shield,
  MapPin,
  Clock,
  Plus,
} from "lucide-react";
import { useUserStore } from "@/lib/stores/userStore";
import { SupportTicketList } from "@/components/support/SupportTicketList";
import { CreateTicketForm } from "@/components/support/CreateTicketForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const helpCategories = [
  {
    title: "Bookings & Reservations",
    description: "Manage your hotel bookings, modifications, and cancellations",
    icon: Calendar,
    color: "bg-blue-500",
    questions: [
      {
        question: "How do I make a hotel booking?",
        answer:
          "To make a booking, simply search for your destination and dates on our homepage, select your preferred hotel, choose your room type, and complete the payment process. You'll receive a confirmation email with your booking details.",
      },
      {
        question: "Can I modify or cancel my booking?",
        answer:
          "Yes, you can modify or cancel your booking through your account dashboard or by contacting our customer support. Please note that cancellation policies vary by hotel and booking type.",
      },
      {
        question: "How do I check my booking status?",
        answer:
          "You can check your booking status by logging into your account and viewing your bookings section, or by using the booking reference number provided in your confirmation email.",
      },
    ],
  },
  {
    title: "Payments & Billing",
    description: "Payment methods, refunds, and billing inquiries",
    icon: CreditCard,
    color: "bg-green-500",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay. All payments are processed securely through our encrypted payment system.",
      },
      {
        question: "When will I be charged for my booking?",
        answer:
          "Payment is typically charged at the time of booking. Some hotels may offer pay-later options, which will be clearly indicated during the booking process.",
      },
      {
        question: "How do I get a refund?",
        answer:
          "Refunds are processed according to the hotel's cancellation policy. You can request a refund through your account dashboard or by contacting our support team. Refunds typically take 5-10 business days to appear on your statement.",
      },
    ],
  },
  {
    title: "Account & Profile",
    description: "Account management, login issues, and profile settings",
    icon: User,
    color: "bg-purple-500",
    questions: [
      {
        question: "How do I create an account?",
        answer:
          "You can create an account by clicking 'Sign In' in the top right corner, then selecting 'Create Account'. You'll need to provide your email address, create a password, and verify your email.",
      },
      {
        question: "I forgot my password. How do I reset it?",
        answer:
          "Click on 'Forgot Password' on the login page, enter your email address, and we'll send you a password reset link. Follow the instructions in the email to create a new password.",
      },
      {
        question: "How do I update my profile information?",
        answer:
          "Log into your account, go to 'Profile' in the user menu, and click 'Edit Profile'. You can update your personal information, contact details, and preferences.",
      },
    ],
  },
  {
    title: "Technical Support",
    description: "Website issues, app problems, and technical assistance",
    icon: Settings,
    color: "bg-orange-500",
    questions: [
      {
        question: "The website is loading slowly. What should I do?",
        answer:
          "Try refreshing the page or clearing your browser cache. If the problem persists, check your internet connection or try using a different browser. You can also contact our technical support team.",
      },
      {
        question: "I'm having trouble with the mobile app. Can you help?",
        answer:
          "Make sure you have the latest version of the app installed. Try closing and reopening the app, or restarting your device. If issues continue, contact our support team with details about your device and the problem you're experiencing.",
      },
      {
        question: "How do I enable notifications?",
        answer:
          "Go to your account settings and navigate to the 'Notifications' section. You can choose which types of notifications you'd like to receive, including booking confirmations, price alerts, and promotional offers.",
      },
    ],
  },
];

const contactOptions = [
  {
    title: "Live Chat",
    description: "Get instant help from our support team",
    icon: MessageCircle,
    availability: "Available 24/7",
    action: "Start Chat",
    color: "bg-blue-500",
  },
  {
    title: "Email Support",
    description: "Send us a detailed message and we'll respond within 24 hours",
    icon: Mail,
    availability: "Response within 24h",
    action: "Send Email",
    color: "bg-green-500",
  },
  {
    title: "Phone Support",
    description: "Speak directly with our customer service team",
    icon: Phone,
    availability: "Mon-Fri 9AM-6PM EST",
    action: "Call Now",
    color: "bg-purple-500",
  },
];

const quickLinks = [
  { title: "Booking Guide", href: "/guide", icon: HelpCircle },
  { title: "Cancellation Policy", href: "/cancellation", icon: Shield },
  { title: "Find Hotels", href: "/search", icon: MapPin },
  { title: "Check-in Times", href: "/checkin", icon: Clock },
];

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showTickets, setShowTickets] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const { user, isAuthenticated } = useUserStore();

  if (isAuthenticated && showTickets) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1
                className="text-3xl font-bold text-foreground"
                style={{
                  fontFamily: "var(--e-global-typography-primary-font-family)",
                  fontWeight: "var(--e-global-typography-primary-font-weight)",
                }}
              >
                My Support Tickets
              </h1>
              <p
                className="text-muted-foreground"
                style={{
                  fontFamily: "var(--e-global-typography-text-font-family)",
                  fontWeight: "var(--e-global-typography-text-font-weight)",
                }}
              >
                Manage your support requests
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setShowCreateForm(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Ticket
              </Button>
              <Button variant="outline" onClick={() => setShowTickets(false)}>
                Back to Help Center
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

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white dark:form-red-900 dark:via-red-900 dark:to-red-900 dark:to-red-1000 py-8 md:py-12 overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1
              className="text-2xl md:text-4xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-white to-red-100 bg-clip-text text-transparent"
              style={{
                fontFamily: "var(--e-global-typography-primary-font-family)",
                fontWeight: "var(--e-global-typography-primary-font-weight)",
              }}
            >
              How can we help you?
            </h1>
            <p
              className="text-base md:text-xl mb-4 md:mb-6 text-red-100 max-w-3xl mx-auto leading-relaxed"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              Find answers to common questions or get in touch with our
              dedicated support team
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 md:py-10 w-full md:w-5/6 m-auto">
        {/* Quick Links */}
        <div className="mb-8 md:mb-12">
          <div className="text-center mb-6 md:mb-8">
            <h2
              className="text-2xl md:text-3xl font-bold text-foreground mb-3 md:mb-4"
              style={{
                fontFamily: "var(--e-global-typography-primary-font-family)",
                fontWeight: "var(--e-global-typography-primary-font-weight)",
              }}
            >
              Quick Access
            </h2>
            <p
              className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              Get instant access to the most commonly requested information and
              resources
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {quickLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <Card
                  key={index}
                  className="group hover:shadow-md transition-all duration-300 hover:-translate-y-1 border-0 shadow-sm bg-background backdrop-blur-sm"
                >
                  <CardContent className="p-4 md:p-6 text-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3
                      className="font-semibold text-foreground group-hover:text-primary transition-colors"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-accent-font-family)",
                        fontWeight:
                          "var(--e-global-typography-accent-font-weight)",
                      }}
                    >
                      {link.title}
                    </h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Contact Options */}
        <div className="mb-8 md:mb-12">
          <div className="text-center mb-6 md:mb-8">
            <h2
              className="text-2xl md:text-3xl font-bold text-foreground mb-3 md:mb-4"
              style={{
                fontFamily: "var(--e-global-typography-primary-font-family)",
                fontWeight: "var(--e-global-typography-primary-font-weight)",
              }}
            >
              Get in Touch
            </h2>
            <p
              className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              Choose your preferred way to connect with our support team
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {contactOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <Card
                  key={index}
                  className="group text-center hover:shadow-md transition-all duration-300 hover:-translate-y-1 border-0 shadow-sm bg-background backdrop-blur-sm"
                >
                  <CardHeader className="pb-2">
                    <div className="relative">
                      <div
                        className={`w-14 h-14 ${option.color} rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    <CardTitle
                      className="text-lg md:text-xl font-bold text-foreground group-hover:text-primary transition-colors"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-primary-font-family)",
                        fontWeight:
                          "var(--e-global-typography-primary-font-weight)",
                      }}
                    >
                      {option.title}
                    </CardTitle>
                    <CardDescription
                      className="text-sm md:text-base text-muted-foreground leading-relaxed"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-text-font-family)",
                        fontWeight:
                          "var(--e-global-typography-text-font-weight)",
                      }}
                    >
                      {option.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="bg-muted rounded-xl p-3 md:p-4 mb-4">
                      <p
                        className="text-sm font-medium text-muted-foreground"
                        style={{
                          fontFamily:
                            "var(--e-global-typography-text-font-family)",
                          fontWeight:
                            "var(--e-global-typography-text-font-weight)",
                        }}
                      >
                        {option.availability}
                      </p>
                    </div>
                    <Button
                      className="w-full h-11 text-sm md:text-base font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                      variant="default"
                      onClick={() => {
                        if (option.title === "Live Chat" && isAuthenticated) {
                          setShowTickets(true);
                        } else if (
                          option.title === "Live Chat" &&
                          !isAuthenticated
                        ) {
                          // Redirect to login or show login modal
                          window.location.href = "/auth";
                        }
                      }}
                    >
                      {option.action}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-8 md:mb-12">
          <div className="text-center mb-6 md:mb-8">
            <h2
              className="text-2xl md:text-3xl font-bold text-foreground mb-3 md:mb-4"
              style={{
                fontFamily: "var(--e-global-typography-primary-font-family)",
                fontWeight: "var(--e-global-typography-primary-font-weight)",
              }}
            >
              Frequently Asked Questions
            </h2>
            <p
              className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              Find answers to the most common questions about our services
            </p>
          </div>
          <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
            {helpCategories.map((category, categoryIndex) => {
              const Icon = category.icon;
              return (
                <Card
                  key={categoryIndex}
                  className="border-0 shadow-sm bg-background backdrop-blur-sm"
                >
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-center mb-4 md:mb-6">
                      <div
                        className={`w-14 h-14 hidden md:flex ${category.color} rounded-2xl flex items-center justify-center mr-4 shadow-sm`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3
                          className="text-lg md:text-xl font-bold text-foreground mb-1 md:mb-2"
                          style={{
                            fontFamily:
                              "var(--e-global-typography-primary-font-family)",
                            fontWeight:
                              "var(--e-global-typography-primary-font-weight)",
                          }}
                        >
                          {category.title}
                        </h3>
                        <p
                          className="text-muted-foreground text-sm md:text-base"
                          style={{
                            fontFamily:
                              "var(--e-global-typography-text-font-family)",
                            fontWeight:
                              "var(--e-global-typography-text-font-weight)",
                          }}
                        >
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <Accordion type="single" collapsible className="w-full">
                      {category.questions.map((faq, faqIndex) => (
                        <AccordionItem
                          key={faqIndex}
                          value={`${categoryIndex}-${faqIndex}`}
                          className="border-b border-muted last:border-b-0"
                        >
                          <AccordionTrigger className="text-left py-4 hover:no-underline group">
                            <span
                              className="text-sm md:text-base font-semibold text-foreground group-hover:text-primary transition-colors"
                              style={{
                                fontFamily:
                                  "var(--e-global-typography-accent-font-family)",
                                fontWeight:
                                  "var(--e-global-typography-accent-font-weight)",
                              }}
                            >
                              {faq.question}
                            </span>
                          </AccordionTrigger>
                          <AccordionContent
                            className="text-muted-foreground leading-relaxed pb-4 text-sm md:text-base"
                            style={{
                              fontFamily:
                                "var(--e-global-typography-text-font-family)",
                              fontWeight:
                                "var(--e-global-typography-text-font-weight)",
                            }}
                          >
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Contact Information */}
        <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 rounded-2xl p-6 md:p-10 text-center text-white overflow-hidden">
          {/* Background Pattern */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20v20h20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>

          <div className="relative z-10">
            <h3
              className="text-xl md:text-3xl font-bold mb-3 md:mb-4"
              style={{
                fontFamily: "var(--e-global-typography-primary-font-family)",
                fontWeight: "var(--e-global-typography-primary-font-weight)",
              }}
            >
              Still need help?
            </h3>
            <p
              className="text-sm md:text-base text-blue-100 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              If you couldn't find what you're looking for, our dedicated
              support team is here to help you 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <Button
                size="lg"
                className="h-11 px-6 text-sm md:text-base font-semibold bg-white text-blue-600 hover:bg-blue-50 hover:text-blue-700 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
                asChild
              >
                <Link href="/chat">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Start Live Chat
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 px-6 text-sm md:text-base font-semibold bg-white text-blue-600 hover:bg-blue-50 hover:text-blue-700 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <Mail className="h-5 w-5 mr-2" />
                Send Email
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

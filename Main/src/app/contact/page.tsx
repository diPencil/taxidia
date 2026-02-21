"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  category: z.string().min(1, "Please select a category"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    title: "Email Us",
    description: "Send us an email and we'll respond within 24 hours",
    value: "support@taxidia.com",
    icon: Mail,
    color: "bg-blue-500",
  },
  {
    title: "Call Us",
    description: "Speak with our customer service team",
    value: "+1 (555) 123-4567",
    icon: Phone,
    color: "bg-green-500",
  },
  {
    title: "Visit Us",
    description: "Come visit our headquarters",
    value: "123 Travel Street, New York, NY 10001",
    icon: MapPin,
    color: "bg-purple-500",
  },
  {
    title: "Office Hours",
    description: "Our customer service hours",
    value: "Mon-Fri: 9AM-6PM EST\nSat: 10AM-4PM EST",
    icon: Clock,
    color: "bg-orange-500",
  },
];

const socialLinks = [
  {
    name: "Facebook",
    icon: Facebook,
    href: "https://facebook.com/taxidia",
    color: "hover:bg-blue-600",
  },
  {
    name: "Twitter",
    icon: Twitter,
    href: "https://twitter.com/taxidia",
    color: "hover:bg-sky-500",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://instagram.com/taxidia",
    color: "hover:bg-pink-600",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com/company/taxidia",
    color: "hover:bg-blue-700",
  },
];

const inquiryCategories = [
  "General Inquiry",
  "Booking Support",
  "Payment Issues",
  "Account Problems",
  "Technical Support",
  "Partnership",
  "Feedback",
  "Other",
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Form submitted:", data);
    toast.success(
      "Thank you for your message! We'll get back to you within 24 hours."
    );
    reset();
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white dark:from-red-900 dark:via-red-900 dark:to-red-900 dark:to-red-1000 py-8 md:py-12 overflow-hidden">
        {/* Background Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-white to-red-100 bg-clip-text text-transparent">
              Get in Touch
            </h1>
            <p className="text-sm md:text-base mb-4 md:mb-6 text-red-100 max-w-2xl mx-auto leading-relaxed">
              We'd love to hear from you. Send us a message and we'll respond as
              soon as possible.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 md:py-10 w-full md:w-5/6 m-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
          {/* Contact Form */}
          <div>
            <Card className="border-0 shadow-sm bg-background backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  Send us a Message
                </CardTitle>
                <CardDescription className="text-sm md:text-base text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24
                  hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 md:p-6 pt-0">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="text-sm font-semibold text-foreground"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        {...register("name")}
                        placeholder="Enter your full name"
                        className={`h-11 text-sm rounded-xl border-2 transition-all duration-300 focus:ring-4 focus:ring-blue-100 ${
                          errors.name
                            ? "border-red-500 focus:border-red-500"
                            : "border-gray-200 focus:border-blue-500"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-sm text-red-500 font-medium">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-sm font-semibold text-foreground"
                      >
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        {...register("email")}
                        placeholder="Enter your email"
                        className={`h-11 text-sm rounded-xl border-2 transition-all duration-300 focus:ring-4 focus:ring-blue-100 ${
                          errors.email
                            ? "border-red-500 focus:border-red-500"
                            : "border-gray-200 focus:border-blue-500"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-sm text-red-500 font-medium">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="category"
                      className="text-sm font-semibold text-foreground"
                    >
                      Inquiry Category *
                    </Label>
                    <Select
                      onValueChange={(value) =>
                        register("category").onChange({ target: { value } })
                      }
                    >
                      <SelectTrigger
                        className={`h-11 text-sm rounded-xl border-2 transition-all duration-300 focus:ring-4 focus:ring-blue-100 ${
                          errors.category
                            ? "border-red-500 focus:border-red-500"
                            : "border-gray-200 focus:border-blue-500"
                        }`}
                      >
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl border-2 border-gray-200 shadow-xl">
                        {inquiryCategories.map((category) => (
                          <SelectItem
                            key={category}
                            value={category}
                            className="text-sm py-2"
                          >
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.category && (
                      <p className="text-sm text-red-500 font-medium">
                        {errors.category.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="subject"
                      className="text-sm font-semibold text-foreground"
                    >
                      Subject *
                    </Label>
                    <Input
                      id="subject"
                      {...register("subject")}
                      placeholder="What is this about?"
                      className={`h-11 text-sm rounded-xl border-2 transition-all duration-300 focus:ring-4 focus:ring-blue-100 ${
                        errors.subject
                          ? "border-red-500 focus:border-red-500"
                          : "border-gray-200 focus:border-blue-500"
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-sm text-red-500 font-medium">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="message"
                      className="text-sm font-semibold text-foreground"
                    >
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      {...register("message")}
                      placeholder="Tell us more about your inquiry..."
                      rows={4}
                      className={`text-sm rounded-xl border-2 transition-all duration-300 focus:ring-4 focus:ring-blue-100 resize-none ${
                        errors.message
                          ? "border-red-500 focus:border-red-500"
                          : "border-gray-200 focus:border-blue-500"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-sm text-red-500 font-medium">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-11 text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4">
                Contact Information
              </h2>
              <div className="space-y-3">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <Card
                      key={index}
                      className="border-0 shadow-sm bg-background backdrop-blur-sm hover:shadow-md transition-all duration-300"
                    >
                      <CardContent className="p-4 md:p-6">
                        <div className="flex items-start space-x-4">
                          <div
                            className={`w-10 h-10 md:w-12 md:h-12 ${info.color} rounded-2xl flex items-center justify-center shrink-0`}
                          >
                            <Icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-base md:text-lg text-foreground mb-1">
                              {info.title}
                            </h3>
                            <p className="text-muted-foreground mb-2 text-sm">
                              {info.description}
                            </p>
                            <p className="font-semibold text-foreground whitespace-pre-line text-sm">
                              {info.value}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-3 md:mb-4">
                Follow Us
              </h3>
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      size="icon"
                      className={`h-10 w-10 ${social.color} hover:text-white border-2 border-gray-200 hover:border-transparent rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-110`}
                      asChild
                    >
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icon className="h-5 w-5" />
                        <span className="sr-only">{social.name}</span>
                      </a>
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Live Chat CTA */}
            <Card className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 border-0 shadow-sm overflow-hidden rounded-2xl">
              {/* Background Pattern */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20v20h20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
              ></div>

              <CardContent className="p-6 text-center text-white relative z-10">
                <MessageCircle className="h-10 w-10 text-blue-200 mx-auto mb-3" />
                <h3 className="text-lg md:text-xl font-bold mb-3">
                  Need Immediate Help?
                </h3>
                <p className="text-blue-100 mb-6 text-sm">
                  Start a live chat with our support team for instant
                  assistance.
                </p>
                <Button className="h-11 px-6 text-sm font-semibold bg-white text-blue-600 hover:bg-blue-50 hover:text-blue-700 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Start Live Chat
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-8 md:mt-10">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-foreground mb-3 md:mb-4">
              Common Questions
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              Quick answers to frequently asked questions about our support
              services
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Card className="border-0 shadow-sm bg-background backdrop-blur-sm hover:shadow-md transition-all duration-300">
              <CardContent className="p-4 md:p-6">
                <h3 className="font-bold text-base md:text-lg text-foreground mb-3">
                  How quickly do you respond?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  We typically respond to emails within 24 hours during business
                  days. For urgent matters, please use our live chat feature for
                  immediate assistance.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm bg-background backdrop-blur-sm hover:shadow-md transition-all duration-300">
              <CardContent className="p-4 md:p-6">
                <h3 className="font-bold text-base md:text-lg text-foreground mb-3">
                  What information should I include?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Please include your booking reference number (if applicable),
                  detailed description of your issue, and any relevant
                  screenshots or documents that might help us assist you better.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm bg-background backdrop-blur-sm hover:shadow-md transition-all duration-300">
              <CardContent className="p-4 md:p-6">
                <h3 className="font-bold text-base md:text-lg text-foreground mb-3">
                  Can I call for urgent issues?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Yes, our phone support is available Monday-Friday 9AM-6PM EST.
                  For after-hours emergencies, please use our live chat or email
                  support.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm bg-background backdrop-blur-sm hover:shadow-md transition-all duration-300">
              <CardContent className="p-4 md:p-6">
                <h3 className="font-bold text-base md:text-lg text-foreground mb-3">
                  Do you offer support in other languages?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Currently, we provide support in English, Spanish, and French.
                  We're working on adding more languages to better serve our
                  international customers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

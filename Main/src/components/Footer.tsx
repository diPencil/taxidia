"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Apple,
  Play,
} from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Press", href: "/press" },
    { name: "Blog", href: "/blogs" },
  ],
  explore: [
    { name: "Top Destinations", href: "/destinations" },
    { name: "Packages", href: "/packages" },
    { name: "Hotels", href: "/search" },
    { name: "Special Offers", href: "/offers" },
  ],
  support: [
    { name: "Help Center", href: "/support" },
    { name: "Contact Us", href: "/contact" },
    { name: "FAQs", href: "/faqs" },
    { name: "Booking Guide", href: "/guide" },
  ],
  legal: [
    { name: "Terms & Conditions", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Cookie Policy", href: "/cookies" },
    { name: "Refund Policy", href: "/refund" },
  ],
};

const paymentMethods = [
  { name: "Visa", icon: "💳" },
  { name: "Mastercard", icon: "💳" },
  { name: "American Express", icon: "💳" },
  { name: "PayPal", icon: "💰" },
  { name: "Apple Pay", icon: "🍎" },
  { name: "Google Pay", icon: "📱" },
];

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "https://facebook.com" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
  { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white border-t border-gray-800 pt-3 md:pt-5">
      <div className="container mx-auto px-4 md:px-6 py-6 md:py-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 mb-8 md:mb-10">
          {/* Company Info */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <p
              className="text-gray-300 mb-4"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              Your trusted partner for unforgettable travel experiences. Book
              hotels with the best prices and exclusive deals worldwide.
            </p>

            {/* Contact Info */}
            <div
              className="space-y-2 mb-4"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              <div className="flex items-center text-gray-300">
                <Phone className="h-4 w-4 mr-2" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="h-4 w-4 mr-2" />
                <span>support@taxidia.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin className="h-4 w-4 mr-2" />
                <span>123 Travel Street, New York, NY 10001</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 mt-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-12 w-12 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
                    aria-label={social.name}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3
              className="font-semibold text-white mb-4"
              style={{
                fontFamily: "var(--e-global-typography-primary-font-family)",
                fontWeight: "var(--e-global-typography-primary-font-weight)",
              }}
            >
              Company
            </h3>
            <ul
              className="space-y-2"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Links */}
          <div>
            <h3
              className="font-semibold text-white mb-4"
              style={{
                fontFamily: "var(--e-global-typography-primary-font-family)",
                fontWeight: "var(--e-global-typography-primary-font-weight)",
              }}
            >
              Explore
            </h3>
            <ul
              className="space-y-2"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3
              className="font-semibold text-white mb-4"
              style={{
                fontFamily: "var(--e-global-typography-primary-font-family)",
                fontWeight: "var(--e-global-typography-primary-font-weight)",
              }}
            >
              Support
            </h3>
            <ul
              className="space-y-2"
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* App Download Section */}
        <div className="border-t border-gray-800 py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
            <div
              style={{
                fontFamily: "var(--e-global-typography-text-font-family)",
                fontWeight: "var(--e-global-typography-text-font-weight)",
              }}
            >
              <h3
                className="font-semibold text-white mb-2"
                style={{
                  fontFamily: "var(--e-global-typography-primary-font-family)",
                  fontWeight: "var(--e-global-typography-primary-font-weight)",
                }}
              >
                Download Our App
              </h3>
              <p className="text-gray-300">
                Get exclusive deals and manage bookings on the go
              </p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
              <a
                href="#"
                className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Apple className="h-6 w-6" />
                <div className="text-left">
                  <div>Download on the</div>
                  <div className="font-semibold">App Store</div>
                </div>
              </a>
              <a
                href="#"
                className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Play className="h-6 w-6" />
                <div className="text-left">
                  <div>Get it on</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="border-t border-gray-800 py-4 md:py-6">
          <h3
            className="font-semibold text-white mb-3"
            style={{
              fontFamily: "var(--e-global-typography-primary-font-family)",
              fontWeight: "var(--e-global-typography-primary-font-weight)",
            }}
          >
            We Accept
          </h3>
          <div
            className="flex flex-wrap gap-2"
            style={{
              fontFamily: "var(--e-global-typography-text-font-family)",
              fontWeight: "var(--e-global-typography-text-font-weight)",
            }}
          >
            {paymentMethods.map((method) => (
              <div
                key={method.name}
                className="px-2 py-1 bg-gray-800 rounded-md flex items-center space-x-1.5"
              >
                <span className="font-medium">{method.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Links & Copyright */}
        <div className="border-t border-gray-800 pt-4 md:pt-6">
          <div
            className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4"
            style={{
              fontFamily: "var(--e-global-typography-text-font-family)",
              fontWeight: "var(--e-global-typography-text-font-weight)",
            }}
          >
            <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <p className="text-gray-300 text-center md:text-right">
              © {new Date().getFullYear()} Taxidia Hotels & Holidays. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

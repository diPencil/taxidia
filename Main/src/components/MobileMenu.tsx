"use client";

import Link from "next/link";
import { useUserStore } from "@/lib/stores/userStore";
import { Logo } from "./Logo";
import {
  X,
  User,
  LogOut,
  Settings,
  Heart,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCurrency: { code: string; name: string; symbol: string };
  setSelectedCurrency: (currency: {
    code: string;
    name: string;
    symbol: string;
  }) => void;
  selectedLanguage: { code: string; name: string; flag: string };
  setSelectedLanguage: (language: {
    code: string;
    name: string;
    flag: string;
  }) => void;
  currencies: Array<{ code: string; name: string; symbol: string }>;
  languages: Array<{ code: string; name: string; flag: string }>;
}

export function MobileMenu({
  isOpen,
  onClose,
  selectedCurrency,
  setSelectedCurrency,
  selectedLanguage,
  setSelectedLanguage,
  currencies,
  languages,
}: MobileMenuProps) {
  const { user, isAuthenticated, logout } = useUserStore();

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-80 sm:w-96 p-0">
        <SheetHeader className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            <Logo showText={false} />
          </div>
        </SheetHeader>

        <div className="flex flex-col space-y-6 px-6 pb-6 overflow-y-auto scrollbar-thin h-full">
          {/* Navigation Links */}
          <nav className="flex flex-col space-y-4">
            <Link
              href="/"
              className="font-medium text-foreground transition-colors"
              onClick={onClose}
              style={{
                fontFamily: "var(--e-global-typography-accent-font-family)",
                fontWeight: "var(--e-global-typography-accent-font-weight)",
              }}
            >
              Home
            </Link>
            <Link
              href="/selections"
              className="font-medium text-foreground hover:text-primary transition-colors"
              style={{
                fontFamily: "var(--e-global-typography-accent-font-family)",
                fontWeight: "var(--e-global-typography-accent-font-weight)",
              }}
            >
              Quotes
            </Link>

            <div className="space-y-2">
              <h3
                className="font-semibold text-muted-foreground uppercase tracking-wider"
                style={{
                  fontFamily: "var(--e-global-typography-primary-font-family)",
                  fontWeight: "var(--e-global-typography-primary-font-weight)",
                }}
              >
                Explore
              </h3>
              <div className="ml-4 space-y-2">
                <Link
                  href="/blogs"
                  className="block text-foreground transition-colors"
                  onClick={onClose}
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Blogs
                </Link>
                <Link
                  href="/destinations"
                  className="block text-foreground transition-colors"
                  onClick={onClose}
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Top Destinations
                </Link>
                <Link
                  href="/packages"
                  className="block text-foreground transition-colors"
                  onClick={onClose}
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Packages
                </Link>
              </div>
            </div>

            <div className="space-y-2">
              <h3
                className="font-semibold text-muted-foreground uppercase tracking-wider"
                style={{
                  fontFamily: "var(--e-global-typography-primary-font-family)",
                  fontWeight: "var(--e-global-typography-primary-font-weight)",
                }}
              >
                Help
              </h3>
              <div className="ml-4 space-y-2">
                <Link
                  href="/chat"
                  className="flex items-center text-foreground transition-colors"
                  onClick={onClose}
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Chat Support
                </Link>
                <Link
                  href="/support"
                  className="block text-foreground transition-colors"
                  onClick={onClose}
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Support Center
                </Link>
                <Link
                  href="/contact"
                  className="block text-foreground transition-colors"
                  onClick={onClose}
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </nav>

          {/* Currency and Language Selectors */}
          <div className="space-y-4 pt-4 border-t">
            <div className="space-y-2">
              <label
                className="font-medium text-foreground"
                style={{
                  fontFamily: "var(--e-global-typography-accent-font-family)",
                  fontWeight: "var(--e-global-typography-accent-font-weight)",
                }}
              >
                Currency
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    {selectedCurrency.symbol} {selectedCurrency.name}
                    <ChevronDown className="size-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  {currencies.map((currency) => (
                    <DropdownMenuItem
                      key={currency.code}
                      onClick={() => setSelectedCurrency(currency)}
                      style={{
                        fontFamily:
                          "var(--e-global-typography-text-font-family)",
                        fontWeight:
                          "var(--e-global-typography-text-font-weight)",
                      }}
                    >
                      {currency.symbol} {currency.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="space-y-2">
              <label
                className="font-medium text-foreground"
                style={{
                  fontFamily: "var(--e-global-typography-accent-font-family)",
                  fontWeight: "var(--e-global-typography-accent-font-weight)",
                }}
              >
                Language
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    {selectedLanguage.flag} {selectedLanguage.name}
                    <ChevronDown className="size-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  {languages.map((language) => (
                    <DropdownMenuItem
                      key={language.code}
                      onClick={() => setSelectedLanguage(language)}
                      style={{
                        fontFamily:
                          "var(--e-global-typography-text-font-family)",
                        fontWeight:
                          "var(--e-global-typography-text-font-weight)",
                      }}
                    >
                      {language.flag} {language.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Auth Section */}
          <div className="pt-4 border-t">
            {isAuthenticated ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                    <User className="size-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p
                      className="font-medium text-foreground"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-primary-font-family)",
                        fontWeight:
                          "var(--e-global-typography-primary-font-weight)",
                      }}
                    >
                      {user?.name || "User"}
                    </p>
                    <p
                      className="text-sm text-muted-foreground"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-text-font-family)",
                        fontWeight:
                          "var(--e-global-typography-text-font-weight)",
                      }}
                    >
                      {user?.email}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    asChild
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    <Link href="/profile" onClick={onClose}>
                      <User className="mr-1 size-5" />
                      Profile
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    asChild
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    <Link href="/bookings" onClick={onClose}>
                      <Settings className="mr-1 size-5" />
                      Bookings
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    asChild
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    <Link href="/favorites" onClick={onClose}>
                      <Heart className="mr-1 size-5" />
                      Favorites
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-destructive"
                    onClick={handleLogout}
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    <LogOut className="mr-1 size-5" />
                    Logout
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full"
                  asChild
                  style={{
                    fontFamily: "var(--e-global-typography-accent-font-family)",
                    fontWeight: "var(--e-global-typography-accent-font-weight)",
                  }}
                >
                  <Link href="/auth/otp" onClick={onClose}>
                    Sign In
                  </Link>
                </Button>
                <Button
                  className="w-full"
                  asChild
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  <Link href="/auth/otp" onClick={onClose}>
                    Sign Up
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

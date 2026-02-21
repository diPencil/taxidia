"use client";

import { useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useUserStore } from "@/lib/stores/userStore";
import { Logo } from "./Logo";
import {
  Sun,
  Moon,
  Heart,
  ChevronDown,
  User,
  LogOut,
  Settings,
  Menu,
  Bell,
  HelpCircle,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MobileMenu } from "./MobileMenu";
import { notificationsMock } from "@/lib/data/notifications";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { SupportWidget } from "@/components/support/SupportWidget";

const currencies = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ" },
  { code: "SAR", name: "Saudi Riyal", symbol: "ر.س" },
  { code: "EGP", name: "Egyptian Pound", symbol: "£" },
];

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
];

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const { user, isAuthenticated, logout, setUser } = useUserStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(currencies[0]);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  const [authName, setAuthName] = useState("");

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background">
        <div className="container flex h-16 items-center justify-between px-4 w-full md:w-[90%] m-auto">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="font-medium text-foreground hover:text-primary transition-colors"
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

            {/* Explore Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center hover:bg-transparent hover:text-primary"
                  style={{
                    fontFamily: "var(--e-global-typography-accent-font-family)",
                    fontWeight: "var(--e-global-typography-accent-font-weight)",
                  }}
                >
                  <span>Explore</span>
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <Link
                    href="/blogs"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    Blogs
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/destinations"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    Top Destinations
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/packages"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    Packages
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Help Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center hover:bg-transparent hover:text-primary"
                  style={{
                    fontFamily: "var(--e-global-typography-accent-font-family)",
                    fontWeight: "var(--e-global-typography-accent-font-weight)",
                  }}
                >
                  <span>Help</span>
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <Link
                    href="/chat"
                    className="flex items-center"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    Chat Support
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/support"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    Support Center
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/contact"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    Contact Us
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="size-10 hover:bg-transparent hover:text-primary"
            >
              <Sun className="size-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute size-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* Favorites */}
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="hidden md:flex size-10 hover:bg-transparent hover:text-primary"
            >
              <Link href="/favorites">
                <Heart className="size-5" />
                <span className="sr-only">Favorites</span>
              </Link>
            </Button>

            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden md:flex size-10 hover:bg-transparent hover:text-primary"
                >
                  <Bell className="size-5" />
                  <span className="sr-only">Notifications</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 max-w-[90vw]">
                <div className="px-2 py-2 text-sm font-medium">
                  Notifications
                </div>
                <DropdownMenuSeparator />
                {notificationsMock.length === 0 ? (
                  <div className="p-3 text-sm text-muted-foreground">
                    No new notifications
                  </div>
                ) : (
                  notificationsMock.slice(0, 5).map((n) => (
                    <DropdownMenuItem
                      key={n.id}
                      className="flex flex-col items-start gap-1"
                    >
                      <div className="text-sm font-medium truncate w-full">
                        {n.title}
                      </div>
                      <div className="text-xs text-muted-foreground line-clamp-2">
                        {n.message}
                      </div>
                    </DropdownMenuItem>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Support Popup */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex size-10 hover:bg-transparent hover:text-primary"
              onClick={() => setIsSupportOpen(true)}
            >
              <HelpCircle className="size-5" />
              <span className="sr-only">Support</span>
            </Button>

            {/* Currency Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-1 hover:bg-transparent hover:text-primary"
                >
                  {selectedCurrency.code} <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {currencies.map((currency) => (
                  <DropdownMenuItem
                    key={currency.code}
                    onClick={() => setSelectedCurrency(currency)}
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    {currency.symbol} {currency.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Language Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 px-1 hover:bg-transparent hover:text-primary"
                >
                  {selectedLanguage.code.toUpperCase()}{" "}
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {languages.map((language) => (
                  <DropdownMenuItem
                    key={language.code}
                    onClick={() => setSelectedLanguage(language)}
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    {language.flag} {language.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Auth Section */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center space-x-2 hover:bg-transparent"
                    style={{
                      fontFamily:
                        "var(--e-global-typography-accent-font-family)",
                      fontWeight:
                        "var(--e-global-typography-accent-font-weight)",
                    }}
                  >
                    <User className="size-5" />
                    <span className="hidden sm:inline">
                      {user?.name || "Profile"}
                    </span>
                    <ChevronDown className="size-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link
                      href="/profile"
                      className="flex items-center"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-text-font-family)",
                        fontWeight:
                          "var(--e-global-typography-text-font-weight)",
                      }}
                    >
                      <User className="mr-2 size-5" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href="/bookings"
                      className="flex items-center"
                      style={{
                        fontFamily:
                          "var(--e-global-typography-text-font-family)",
                        fontWeight:
                          "var(--e-global-typography-text-font-weight)",
                      }}
                    >
                      <Settings className="mr-2 size-5" />
                      Bookings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="flex items-center"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    <LogOut className="mr-2 size-5" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Button
                  variant="ghost"
                  asChild
                  className="hover:bg-transparent hover:text-primary"
                  style={{
                    fontFamily: "var(--e-global-typography-accent-font-family)",
                    fontWeight: "var(--e-global-typography-accent-font-weight)",
                  }}
                >
                  <Link href="/auth">Sign In</Link>
                </Button>
                <Button
                  asChild
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  <Link href="/auth">Get Started</Link>
                </Button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-transparent hover:text-primary"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="size-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        selectedCurrency={selectedCurrency}
        setSelectedCurrency={setSelectedCurrency}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        currencies={currencies}
        languages={languages}
      />

      {/* Support Sheet */}
      <Sheet open={isSupportOpen} onOpenChange={setIsSupportOpen}>
        <SheetContent side="right" className="w-full sm:w-[520px] p-0">
          <SheetHeader className="px-6 py-4 border-b">
            <SheetTitle>Support</SheetTitle>
          </SheetHeader>
          <div className="p-4">
            <SupportWidget />
          </div>
        </SheetContent>
      </Sheet>

      {/* Account Sheet */}
      <Sheet open={isAccountOpen} onOpenChange={setIsAccountOpen}>
        <SheetContent side="right" className="w-full sm:w-[420px]">
          <SheetHeader>
            <SheetTitle>Account</SheetTitle>
          </SheetHeader>
          <div className="mt-4 space-y-4">
            {isAuthenticated && user ? (
              <div className="space-y-3">
                <div className="text-sm">
                  <span className="font-medium">Name:</span> {user.name}
                </div>
                <div className="text-sm">
                  <span className="font-medium">Email:</span> {user.email}
                </div>
                <div className="flex gap-2">
                  <Button asChild variant="outline">
                    <Link href="/favorites">Favorites</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/selections">Quotes</Link>
                  </Button>
                </div>
                <Button variant="destructive" onClick={logout}>
                  <LogOut className="h-4 w-4 mr-2" /> Sign out
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="text-sm text-muted-foreground">
                  Sign in or create an account
                </div>
                <input
                  className="w-full h-10 px-3 rounded-md border bg-background border-border text-sm"
                  placeholder="Full name"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                />
                <input
                  className="w-full h-10 px-3 rounded-md border bg-background border-border text-sm"
                  placeholder="Email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                />
                <Button
                  onClick={() => {
                    const name = authName.trim() || "Guest User";
                    const email = authEmail.trim() || "guest@example.com";
                    setUser({
                      id: Date.now(),
                      name,
                      email,
                      role: "customer",
                    } as any);
                    setIsAccountOpen(false);
                  }}
                >
                  Continue
                </Button>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

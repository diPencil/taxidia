"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Heart, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    name: "Home",
    href: "/",
    icon: Home,
  },
  {
    name: "Search",
    href: "/search",
    icon: Search,
  },
  {
    name: "Favorites",
    href: "/favorites",
    icon: Heart,
  },
  {
    name: "Support",
    href: "/support",
    icon: HelpCircle,
  },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border md:hidden">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center space-y-1 p-1 rounded-xl transition-colors min-w-0 max-w-12 min-h-10 max-h-12 flex-1",
                isActive
                  ? "text-primary bg-primary/10"
                  : "text-foreground"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5",
                  isActive ? "text-primary" : "text-foreground"
                )}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

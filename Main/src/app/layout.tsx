import type { Metadata } from "next";
import { Roboto, Roboto_Slab } from "next/font/google";
import { QueryProvider } from "@/components/providers/query-provider";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Footer } from "@/components/Footer";
import { SupportWidget } from "@/components/support/SupportWidget";
import { AppProvider } from "@/contexts/app-context";
import { FavoritesProvider } from "@/contexts/favorites-context";
import { SearchProvider } from "@/contexts/search-context";
import "./globals.css";
import { AdBanner } from "@/components/ad-banner";
import { bannerAds } from "@/lib/data/ads";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Taxidia - Your Travel Partner",
  description: "Book hotels with the best prices and exclusive deals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${roboto.variable} ${robotoSlab.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            <AppProvider>
              <FavoritesProvider>
                <SearchProvider>
                  <div className="flex flex-col min-h-screen">
                    {bannerAds[0] ? (
                      <AdBanner
                        imageUrl={bannerAds[0].imageUrl || "/globe.svg"}
                        linkUrl={bannerAds[0].linkUrl || "#"}
                        altText={bannerAds[0].title}
                      />
                    ) : null}
                    <Navbar />
                    <main className="flex-1 pb-16 md:pb-0">{children}</main>
                    <Footer />
                    <MobileBottomNav />
                    <SupportWidget />
                  </div>
                </SearchProvider>
              </FavoritesProvider>
            </AppProvider>
            <Toaster />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

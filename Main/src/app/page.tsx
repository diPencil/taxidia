import { SearchForm } from "@/components/SearchForm";
import { AdsBanner } from "@/components/AdsBanner";
import { PopupAd } from "@/components/PopupAd";
import { UserStatistics } from "@/components/user-statistics";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative mb-0 md:mb-10">
      {/* Hero Section with Full Width Background */}
      <div
        className="relative w-full min-h-[88vh] overflow-hidden bg-cover bg-center bg-no-repeat flex flex-col justify-center items-center"
        style={{ backgroundImage: "url('/Home-Search.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/30" />

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center my-4">
            <h1
              className="text-3xl md:text-4xl font-bold text-white my-3"
              style={{
                fontFamily: "var(--e-global-typography-primary-font-family)",
                fontWeight: "var(--e-global-typography-primary-font-weight)",
              }}
            >
              Find Your Perfect Stay
            </h1>
          </div>

          {/* Search Form */}
          <div className="bg-card/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-12 w-full md:w-[88%] mx-auto border border-border">
            <SearchForm />
          </div>
        </div>

        {/* Ads Banner */}
        <AdsBanner tier="banner" />
      </div>

      {/* Home Popup Ad (mock) */}
      <PopupAd />

      {/* User Statistics Section */}
      <UserStatistics />

      {/* Blog Cards Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-background">
        <div className="text-center mb-6">
          <h2
            className="text-2xl font-bold mb-2"
            style={{
              fontFamily: "var(--e-global-typography-primary-font-family)",
              fontWeight: "var(--e-global-typography-primary-font-weight)",
            }}
          >
            Travel Blogs
          </h2>
        </div>

        <div className="w-full lg:w-[90%] mx-auto">
          <div className="flex overflow-x-auto gap-4 md:grid md:grid-cols-3 lg:gap-8 mb-4 scrollbar-hide">
            <div className="bg-card rounded-lg shadow-md overflow-hidden transition-shadow border border-border shrink-0 w-80 md:w-auto">
              <div className="h-40 bg-gradient-to-r from-blue-400 to-purple-500"></div>
              <div className="p-4">
                <h3
                  className="text-lg font-semibold text-card-foreground mb-1.5 overflow-hidden text-ellipsis whitespace-nowrap"
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  10 Best Beach Destinations for 2024
                </h3>
                <p
                  className="text-md text-muted-foreground mb-1.5"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Explore the most beautiful beaches around the world and plan
                  your perfect summer getaway.
                </p>
                <div
                  className="flex items-center text-sm text-muted-foreground"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  <span>By Travel Expert</span>
                  <span className="mx-2">•</span>
                  <span>March 15, 2024</span>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-md overflow-hidden transition-shadow border border-border shrink-0 w-80 md:w-auto">
              <div className="h-40 bg-gradient-to-r from-green-400 to-blue-500"></div>
              <div className="p-4">
                <h3
                  className="text-lg font-semibold text-card-foreground mb-1.5 overflow-hidden text-ellipsis whitespace-nowrap"
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  Budget Travel Tips for Europe
                </h3>
                <p
                  className="text-md text-muted-foreground mb-1.5"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Learn how to explore Europe without breaking the bank with
                  these insider tips.
                </p>
                <div
                  className="flex items-center text-xs text-muted-foreground"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  <span>By Budget Traveler</span>
                  <span className="mx-2">•</span>
                  <span>March 12, 2024</span>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-md overflow-hidden transition-shadow border border-border shrink-0 w-80 md:w-auto">
              <div className="h-40 bg-gradient-to-r from-orange-400 to-red-500"></div>
              <div className="p-4">
                <h3
                  className="text-lg font-semibold text-card-foreground mb-1.5 overflow-hidden text-ellipsis whitespace-nowrap"
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  Hidden Gems in Southeast Asia
                </h3>
                <p
                  className="text-md text-muted-foreground mb-1.5"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Discover off-the-beaten-path destinations that will take your
                  breath away.
                </p>
                <div
                  className="flex items-center text-xs text-muted-foreground"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  <span>By Adventure Seeker</span>
                  <span className="mx-2">•</span>
                  <span>March 10, 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link href="/blogs">
            <button
              className="px-8 py-2 transition-colors hover:text-primary"
              style={{
                fontFamily: "var(--e-global-typography-accent-font-family)",
                fontWeight: "var(--e-global-typography-accent-font-weight)",
              }}
            >
              See More
            </button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-background py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2
              className="text-2xl font-bold mb-3"
              style={{
                fontFamily: "var(--e-global-typography-primary-font-family)",
                fontWeight: "var(--e-global-typography-primary-font-weight)",
              }}
            >
              Why Choose Taxidia
            </h2>
          </div>

          <div className="w-full lg:w-[90%] mx-auto">
            <div className="flex overflow-x-auto gap-4 md:grid md:grid-cols-3 lg:gap-8 scrollbar-hide">
              <div className="text-center shrink-0 w-80 md:w-auto">
                <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg
                    className="w-10 h-10 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                    />
                  </svg>
                </div>
                <h3
                  className="text-lg font-semibold text-foreground mb-1.5 overflow-hidden text-ellipsis whitespace-nowrap"
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  Best Prices
                </h3>
                <p
                  className="text-md text-muted-foreground"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  We guarantee the best prices for your hotel bookings
                </p>
              </div>
              <div className="text-center shrink-0 w-80 md:w-auto">
                <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg
                    className="w-10 h-10 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3
                  className="text-lg font-semibold text-foreground mb-1.5 overflow-hidden text-ellipsis whitespace-nowrap"
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  Secure Booking
                </h3>
                <p
                  className="text-md text-muted-foreground"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Your bookings are secure with our advanced encryption
                </p>
              </div>
              <div className="text-center shrink-0 w-80 md:w-auto">
                <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg
                    className="w-10 h-10 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h3
                  className="text-lg font-semibold text-foreground mb-1.5 overflow-hidden text-ellipsis whitespace-nowrap"
                  style={{
                    fontFamily:
                      "var(--e-global-typography-primary-font-family)",
                    fontWeight:
                      "var(--e-global-typography-primary-font-weight)",
                  }}
                >
                  24/7 Support
                </h3>
                <p
                  className="text-md text-muted-foreground"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Round-the-clock customer support for all your needs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Destinations Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-background">
        <div className="text-center mb-6">
          <h2
            className="text-2xl font-bold mb-2"
            style={{
              fontFamily: "var(--e-global-typography-primary-font-family)",
              fontWeight: "var(--e-global-typography-primary-font-weight)",
            }}
          >
            Top Destinations
          </h2>
        </div>

        <div className="w-full lg:w-[90%] mx-auto">
          <div className="flex overflow-x-auto gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 mb-4 scrollbar-hide">
            <div className="bg-card rounded-lg shadow-md overflow-hidden transition-shadow border border-border shrink-0 w-80 md:w-auto">
              <div className="h-40 bg-gradient-to-br from-blue-400 to-purple-600 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-3 left-3 text-white">
                  <h3
                    className="text-lg font-bold overflow-hidden text-ellipsis whitespace-nowrap"
                    style={{
                      fontFamily:
                        "var(--e-global-typography-primary-font-family)",
                      fontWeight:
                        "var(--e-global-typography-primary-font-weight)",
                    }}
                  >
                    Paris, France
                  </h3>
                  <p
                    className="text-md"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    City of Light
                  </p>
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <span
                    className="text-lg font-bold text-primary overflow-hidden text-ellipsis whitespace-nowrap"
                    style={{
                      fontFamily:
                        "var(--e-global-typography-accent-font-family)",
                      fontWeight:
                        "var(--e-global-typography-accent-font-weight)",
                    }}
                  >
                    $299
                  </span>
                  <div
                    className="flex items-center text-md text-foreground"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    <span>⭐ 4.8</span>
                    <span className="ml-1">(1.2K)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-md overflow-hidden transition-shadow border border-border shrink-0 w-80 md:w-auto">
              <div className="h-40 bg-gradient-to-br from-green-400 to-blue-600 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-3 left-3 text-white">
                  <h3
                    className="text-lg font-bold overflow-hidden text-ellipsis whitespace-nowrap"
                    style={{
                      fontFamily:
                        "var(--e-global-typography-primary-font-family)",
                      fontWeight:
                        "var(--e-global-typography-primary-font-weight)",
                    }}
                  >
                    Tokyo, Japan
                  </h3>
                  <p
                    className="text-md"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    Modern Metropolis
                  </p>
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <span
                    className="text-lg font-bold text-primary overflow-hidden text-ellipsis whitespace-nowrap"
                    style={{
                      fontFamily:
                        "var(--e-global-typography-accent-font-family)",
                      fontWeight:
                        "var(--e-global-typography-accent-font-weight)",
                    }}
                  >
                    $459
                  </span>
                  <div
                    className="flex items-center text-md text-foreground"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    <span>⭐ 4.9</span>
                    <span className="ml-1">(987)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-md overflow-hidden transition-shadow border border-border shrink-0 w-80 md:w-auto">
              <div className="h-40 bg-gradient-to-br from-orange-400 to-red-600 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-3 left-3 text-white">
                  <h3
                    className="text-lg font-bold overflow-hidden text-ellipsis whitespace-nowrap"
                    style={{
                      fontFamily:
                        "var(--e-global-typography-primary-font-family)",
                      fontWeight:
                        "var(--e-global-typography-primary-font-weight)",
                    }}
                  >
                    Dubai, UAE
                  </h3>
                  <p
                    className="text-md"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    Desert Oasis
                  </p>
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <span
                    className="text-lg font-bold text-primary overflow-hidden text-ellipsis whitespace-nowrap"
                    style={{
                      fontFamily:
                        "var(--e-global-typography-accent-font-family)",
                      fontWeight:
                        "var(--e-global-typography-accent-font-weight)",
                    }}
                  >
                    $399
                  </span>
                  <div
                    className="flex items-center text-md text-foreground"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    <span>⭐ 4.7</span>
                    <span className="ml-1">(1.6K)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link href="/destinations">
            <button
              className="px-8 py-2 transition-colors hover:text-primary"
              style={{
                fontFamily: "var(--e-global-typography-accent-font-family)",
                fontWeight: "var(--e-global-typography-accent-font-weight)",
              }}
            >
              See More
            </button>
          </Link>
        </div>
      </div>

      {/* Packages Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-background">
        <div className="text-center mb-6">
          <h2
            className="text-2xl font-bold mb-2 overflow-hidden text-ellipsis whitespace-nowrap"
            style={{
              fontFamily: "var(--e-global-typography-primary-font-family)",
              fontWeight: "var(--e-global-typography-primary-font-weight)",
            }}
          >
            Travel Packages
          </h2>
        </div>

        <div className="w-full lg:w-[90%] mx-auto">
          <div className="flex overflow-x-auto gap-4 md:grid md:grid-cols-3 lg:gap-8 mb-4 scrollbar-hide">
            <div className="bg-card rounded-lg shadow-md overflow-hidden transition-shadow border border-border shrink-0 w-80 md:w-auto">
              <div className="h-40 bg-gradient-to-r from-blue-400 to-purple-500 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-3 left-3 text-white">
                  <h3
                    className="text-lg font-bold overflow-hidden text-ellipsis whitespace-nowrap"
                    style={{
                      fontFamily:
                        "var(--e-global-typography-primary-font-family)",
                      fontWeight:
                        "var(--e-global-typography-primary-font-weight)",
                    }}
                  >
                    Paris Romance Package
                  </h3>
                  <p
                    className="text-md"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    5 days • $299 per person
                  </p>
                </div>
              </div>
              <div className="p-4">
                <p
                  className="text-md text-muted-foreground mb-3"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  A romantic 5-day getaway to the City of Light, perfect for
                  couples.
                </p>
                <div
                  className="flex items-center justify-between"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  <span className="text-sm text-muted-foreground">
                    Valid until Dec 31, 2024
                  </span>
                  <Link href="/packages/paris-romance-package">
                    <button className="text-primary hover:text-primary/80 font-medium text-sm">
                      View Details →
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-md overflow-hidden transition-shadow border border-border shrink-0 w-80 md:w-auto">
              <div className="h-40 bg-gradient-to-r from-green-400 to-blue-500 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-3 left-3 text-white">
                  <h3
                    className="text-lg font-bold"
                    style={{
                      fontFamily:
                        "var(--e-global-typography-primary-font-family)",
                      fontWeight:
                        "var(--e-global-typography-primary-font-weight)",
                    }}
                  >
                    Tokyo Cultural Experience
                  </h3>
                  <p
                    className="text-sm opacity-90"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    7 days • $459 per person
                  </p>
                </div>
              </div>
              <div className="p-4">
                <p
                  className="text-muted-foreground mb-3"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Immerse yourself in Japanese culture with this comprehensive
                  7-day tour.
                </p>
                <div
                  className="flex items-center justify-between"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  <span className="text-sm text-muted-foreground">
                    Valid until Dec 31, 2024
                  </span>
                  <Link href="/packages/tokyo-cultural-experience">
                    <button className="text-primary hover:text-primary/80 font-medium text-sm">
                      View Details →
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-md overflow-hidden transition-shadow border border-border shrink-0 w-80 md:w-auto">
              <div className="h-40 bg-gradient-to-r from-orange-400 to-red-500 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-3 left-3 text-white">
                  <h3
                    className="text-lg font-bold"
                    style={{
                      fontFamily:
                        "var(--e-global-typography-primary-font-family)",
                      fontWeight:
                        "var(--e-global-typography-primary-font-weight)",
                    }}
                  >
                    Bali Wellness Retreat
                  </h3>
                  <p
                    className="text-sm opacity-90"
                    style={{
                      fontFamily: "var(--e-global-typography-text-font-family)",
                      fontWeight: "var(--e-global-typography-text-font-weight)",
                    }}
                  >
                    8 days • $599 per person
                  </p>
                </div>
              </div>
              <div className="p-4">
                <p
                  className="text-muted-foreground mb-3"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  Rejuvenate your mind, body, and soul with this 8-day wellness
                  retreat.
                </p>
                <div
                  className="flex items-center justify-between"
                  style={{
                    fontFamily: "var(--e-global-typography-text-font-family)",
                    fontWeight: "var(--e-global-typography-text-font-weight)",
                  }}
                >
                  <span className="text-sm text-muted-foreground">
                    Valid until Dec 31, 2024
                  </span>
                  <Link href="/packages/bali-wellness-retreat">
                    <button className="text-primary hover:text-primary/80 font-medium text-sm">
                      View Details →
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link href="/packages">
            <button
              className="px-8 py-2 transition-colors hover:text-primary"
              style={{
                fontFamily: "var(--e-global-typography-accent-font-family)",
                fontWeight: "var(--e-global-typography-accent-font-weight)",
              }}
            >
              See More
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"
import { useRouter } from "next/navigation"
import type { HotelsSearchData, FlightsSearchData, TripsSearchData } from "@/lib/types"

interface SearchResult {
  id: string
  type: "hotel" | "flight" | "holiday"
  data: any
  timestamp: string
}

interface SearchContextType {
  // Current search state
  isSearching: boolean
  setIsSearching: (searching: boolean) => void

  // Search results
  searchResults: SearchResult[]
  setSearchResults: (results: SearchResult[]) => void

  // Last search queries
  lastHotelsSearch: HotelsSearchData | null
  lastFlightsSearch: FlightsSearchData | null
  lastTripsSearch: TripsSearchData | null

  // Search actions
  performHotelsSearch: (data: HotelsSearchData) => Promise<void>
  performFlightsSearch: (data: FlightsSearchData) => Promise<void>
  performTripsSearch: (data: TripsSearchData) => Promise<void>

  // Clear functions
  clearSearchResults: () => void
}

const SearchContext = createContext<SearchContextType | undefined>(undefined)

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [isSearching, setIsSearching] = useState(false)
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [lastHotelsSearch, setLastHotelsSearch] = useState<HotelsSearchData | null>(null)
  const [lastFlightsSearch, setLastFlightsSearch] = useState<FlightsSearchData | null>(null)
  const [lastTripsSearch, setLastTripsSearch] = useState<TripsSearchData | null>(null)

  const router = useRouter()

  const performHotelsSearch = async (data: HotelsSearchData) => {
    setIsSearching(true)
    setLastHotelsSearch(data)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock results
      const mockResults: SearchResult[] = [
        {
          id: `hotels-${Date.now()}`,
          type: "hotel",
          data: {
            name: "Grand Business Hotel",
            location: data.destination,
            price: "$299/night",
            rating: 4.5,
            amenities: ["WiFi", "Business Center", "Pool", "Spa"],
          },
          timestamp: new Date().toISOString(),
        },
      ]

      setSearchResults(mockResults)

      router.push("/search?type=hotels")
    } catch (error) {
      console.error("Hotels search failed:", error)
    } finally {
      setIsSearching(false)
    }
  }

  const performFlightsSearch = async (data: FlightsSearchData) => {
    setIsSearching(true)
    setLastFlightsSearch(data)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock results
      const mockResults: SearchResult[] = [
        {
          id: `flights-${Date.now()}`,
          type: "flight",
          data: {
            airline: "EgyptAir",
            route: `${data.from} → ${data.to}`,
            price: "$599",
            duration: "3h 45m",
            stops: data.nonStopOnly ? 0 : 1,
          },
          timestamp: new Date().toISOString(),
        },
      ]

      setSearchResults(mockResults)

      router.push("/search?type=flights")
    } catch (error) {
      console.error("Flights search failed:", error)
    } finally {
      setIsSearching(false)
    }
  }

  const performTripsSearch = async (data: TripsSearchData) => {
    setIsSearching(true)
    setLastTripsSearch(data)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock results
      const mockResults: SearchResult[] = [
        {
          id: `holidays-${Date.now()}`,
          type: "holiday",
          data: {
            title: `${data.destination} Holiday Package`,
            duration: "5 days",
            price: "$1,299/person",
            includes: ["Accommodation", "Meals", "Transportation", "Activities"],
            interests: data.interests,
          },
          timestamp: new Date().toISOString(),
        },
      ]

      setSearchResults(mockResults)

      router.push("/search?type=holidays")
    } catch (error) {
      console.error("Holidays search failed:", error)
    } finally {
      setIsSearching(false)
    }
  }

  const clearSearchResults = () => {
    setSearchResults([])
  }

  return (
    <SearchContext.Provider
      value={{
        isSearching,
        setIsSearching,
        searchResults,
        setSearchResults,
        lastHotelsSearch,
        lastFlightsSearch,
        lastTripsSearch,
        performHotelsSearch,
        performFlightsSearch,
        performTripsSearch,
        clearSearchResults,
      }}
    >
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (context === undefined) {
    throw new Error("useSearch must be used within a SearchProvider")
  }
  return context
}



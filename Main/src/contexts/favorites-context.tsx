"use client"

import type React from "react"
import { createContext, useContext } from "react"
import { useLocalStorage } from "@/hooks/use-local-storage"

interface FavoriteItem {
  id: string
  type: "hotel" | "flight" | "trip" | "destination"
  title: string
  subtitle?: string
  image?: string
  price?: string
  rating?: number
  addedAt: string
}

interface FavoritesContextType {
  favorites: FavoriteItem[]
  addToFavorites: (item: Omit<FavoriteItem, "addedAt">) => void
  removeFromFavorites: (id: string) => void
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string, type: "hotel" | "flight" | "trip", title?: string) => void
  clearFavorites: () => void
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<FavoriteItem[]>("taxidia-favorites", [])

  const addToFavorites = (item: Omit<FavoriteItem, "addedAt">) => {
    const newItem: FavoriteItem = {
      ...item,
      addedAt: new Date().toISOString(),
    }
    setFavorites((prev) => [...prev.filter((fav) => fav.id !== item.id), newItem])
  }

  const removeFromFavorites = (id: string) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== id))
  }

  const isFavorite = (id: string) => {
    return favorites.some((fav) => fav.id === id)
  }

  const toggleFavorite = (id: string, type: "hotel" | "flight" | "trip", title?: string) => {
    if (isFavorite(id)) {
      removeFromFavorites(id)
    } else {
      addToFavorites({
        id,
        type,
        title: title || `${type} ${id}`,
      })
    }
  }

  const clearFavorites = () => {
    setFavorites([])
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        toggleFavorite,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider")
  }
  return context
}



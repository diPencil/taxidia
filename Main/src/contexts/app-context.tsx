"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import type { Language, Currency } from "@/lib/types"
import { LANGUAGES, CURRENCIES } from "@/lib/constants"
import { useTranslation } from "@/lib/translations"

import type { TranslationKey } from "@/lib/translations"

interface AppContextType {
  // Theme
  theme: "light" | "dark"
  setTheme: (theme: "light" | "dark") => void

  // Language & Internationalization
  currentLang: string
  setCurrentLang: (lang: string) => void
  currentLanguage: Language
  t: (key: TranslationKey) => string

  // Currency
  currentCurrency: string
  setCurrentCurrency: (currency: string) => void
  currency: Currency

  // Auth state
  signedIn: boolean
  setSignedIn: (signedIn: boolean) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [currentLang, setCurrentLang] = useState("en")
  const [currentCurrency, setCurrentCurrency] = useState("USD")
  const [signedIn, setSignedIn] = useState(false)

  const { t } = useTranslation(currentLang as any)

  // Load persisted preferences
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("taxidia-theme") as "light" | "dark"
      const savedLang = localStorage.getItem("taxidia-language")
      const savedCurrency = localStorage.getItem("taxidia-currency")

      if (savedTheme) setTheme(savedTheme)
      if (savedLang) setCurrentLang(savedLang)
      if (savedCurrency) setCurrentCurrency(savedCurrency)
    }
  }, [])

  // Apply theme to document
  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.classList.toggle("dark", theme === "dark")
      localStorage.setItem("taxidia-theme", theme)
    }
  }, [theme])

  useEffect(() => {
    if (typeof window !== "undefined") {
      const language = LANGUAGES.find((lang) => lang.code === currentLang) || LANGUAGES[0]

      // Set language and direction attributes
      document.documentElement.lang = language.code
      document.documentElement.dir = language.dir

      // Add language-specific font classes for better typography
      document.documentElement.classList.remove(
        "lang-en",
        "lang-ar",
        "lang-fr",
        "lang-es",
        "lang-de",
      )
      document.documentElement.classList.add(`lang-${language.code}`)

      // Store the language preference
      localStorage.setItem("taxidia-language", currentLang)

      window.dispatchEvent(
        new CustomEvent("languageChanged", {
          detail: { language: language.code, direction: language.dir },
        }),
      )
    }
  }, [currentLang])

  // Persist currency
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("taxidia-currency", currentCurrency)
    }
  }, [currentCurrency])

  const currentLanguage = LANGUAGES.find((lang) => lang.code === currentLang) || LANGUAGES[0]
  const currency = CURRENCIES.find((curr) => curr.code === currentCurrency) || CURRENCIES[0]

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        currentLang,
        setCurrentLang,
        currentLanguage,
        t,
        currentCurrency,
        setCurrentCurrency,
        currency,
        signedIn,
        setSignedIn,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}



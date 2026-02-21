import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: string;
  account_id?: number;
  agent_id?: number;
  balance?: number;
}

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  needsVerification: boolean;
  verificationEmail: string | null;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setNeedsVerification: (email: string | null) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      needsVerification: false,
      verificationEmail: null,
      setUser: (user) =>
        set({
          user,
          isAuthenticated: !!user,
          needsVerification: false,
          verificationEmail: null,
        }),
      setLoading: (isLoading) => set({ isLoading }),
      setNeedsVerification: (email) =>
        set({ needsVerification: !!email, verificationEmail: email }),
      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
          needsVerification: false,
          verificationEmail: null,
        }),
    }),
    {
      name: "user-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

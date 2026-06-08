"use client";

import { create } from "zustand";

interface User {
  name: string;
  email: string;
  avatar?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (user?: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  login: (user) =>
    set({
      isAuthenticated: true,
      user: user || {
        name: "Pengguna HoaxShield",
        email: "user@hoaxshield.id",
        avatar: undefined,
      },
    }),
  logout: () => set({ isAuthenticated: false, user: null }),
}));

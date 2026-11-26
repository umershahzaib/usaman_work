"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DemoUser } from "@/types";

interface AuthState {
  user: DemoUser | null;
  signIn: (user: DemoUser) => void;
  signOut: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      signIn: (user) => set({ user }),
      signOut: () => set({ user: null }),
    }),
    { name: "aurelia-auth" },
  ),
);

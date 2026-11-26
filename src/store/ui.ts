"use client";

import { create } from "zustand";
import type { Product } from "@/types";

interface UiState {
  quickView: Product | null;
  mobileNavOpen: boolean;
  searchOpen: boolean;
  setQuickView: (product: Product | null) => void;
  setMobileNavOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
}

export const useUi = create<UiState>((set) => ({
  quickView: null,
  mobileNavOpen: false,
  searchOpen: false,
  setQuickView: (quickView) => set({ quickView }),
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
}));

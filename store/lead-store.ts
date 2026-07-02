"use client";

import { create } from "zustand";
import type { LeadFilter, LeadStatus } from "@/types/lead";

interface LeadStoreState {
  filters: LeadFilter;
  selectedLeadIds: string[];
}

interface LeadStoreActions {
  setFilters: (filters: Partial<LeadFilter>) => void;
  resetFilters: () => void;
  setSearch: (search: string) => void;
  setStatus: (status: LeadStatus | undefined) => void;
  setPage: (page: number) => void;
  toggleLeadSelection: (id: string) => void;
  clearSelection: () => void;
}

type LeadStore = LeadStoreState & LeadStoreActions;

const defaultFilters: LeadFilter = {
  page: 1,
  page_size: 20,
  search: undefined,
  status: undefined,
  assigned_to: undefined,
  company: undefined,
};

export const useLeadStore = create<LeadStore>((set) => ({
  filters: { ...defaultFilters },
  selectedLeadIds: [],

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters, page: 1 },
    })),

  resetFilters: () =>
    set({ filters: { ...defaultFilters } }),

  setSearch: (search) =>
    set((state) => ({
      filters: { ...state.filters, search: search || undefined, page: 1 },
    })),

  setStatus: (status) =>
    set((state) => ({
      filters: { ...state.filters, status, page: 1 },
    })),

  setPage: (page) =>
    set((state) => ({
      filters: { ...state.filters, page },
    })),

  toggleLeadSelection: (id) =>
    set((state) => ({
      selectedLeadIds: state.selectedLeadIds.includes(id)
        ? state.selectedLeadIds.filter((i) => i !== id)
        : [...state.selectedLeadIds, id],
    })),

  clearSelection: () =>
    set({ selectedLeadIds: [] }),
}));

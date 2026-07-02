import api from "@/lib/axios";
import type { DashboardStats, LeadsBySourceItem, LeadsByStatusItem } from "@/types/dashboard";
import type { Lead } from "@/types/lead";

export const DashboardService = {
  async getStats(): Promise<DashboardStats> {
    const response = await api.get<DashboardStats>("/dashboard/stats");
    return response.data;
  },

  async getLeadsBySource(): Promise<LeadsBySourceItem[]> {
    const response = await api.get<LeadsBySourceItem[]>("/dashboard/sources");
    return response.data;
  },

  async getLeadsByStatus(): Promise<LeadsByStatusItem[]> {
    const response = await api.get<LeadsByStatusItem[]>("/dashboard/status");
    return response.data;
  },

  async getRecentLeads(): Promise<Lead[]> {
    const response = await api.get<Lead[]>("/dashboard/recent-leads");
    return response.data;
  },
};
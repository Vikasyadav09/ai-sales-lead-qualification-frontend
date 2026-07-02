import { DashboardService } from "./dashboard.service";
import type { DashboardStats, LeadsBySourceItem, LeadsByStatusItem } from "@/types/dashboard";

export const AnalyticsService = {
  async getStats(): Promise<DashboardStats> {
    return DashboardService.getStats();
  },

  async getSourceAnalysis(): Promise<LeadsBySourceItem[]> {
    return DashboardService.getLeadsBySource();
  },

  async getStatusAnalysis(): Promise<LeadsByStatusItem[]> {
    return DashboardService.getLeadsByStatus();
  },
};
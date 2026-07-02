import { DashboardStats, LeadsBySourceItem, LeadsByStatusItem } from "./dashboard";

export interface AnalyticsData {
  stats: DashboardStats;
  sources: LeadsBySourceItem[];
  statuses: LeadsByStatusItem[];
}

export interface AnalyticsFilter {
  date_from?: string;
  date_to?: string;
}

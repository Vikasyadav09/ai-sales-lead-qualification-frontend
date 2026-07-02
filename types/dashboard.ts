export interface DashboardStats {
  total_leads: number;
  hot_leads: number;
  warm_leads: number;
  cold_leads: number;
  average_score: number;
}

export interface LeadsBySourceItem {
  source: string;
  count: number;
}

export interface LeadsByStatusItem {
  status: string;
  count: number;
}

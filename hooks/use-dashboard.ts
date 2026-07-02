import { useQuery } from "@tanstack/react-query";
import { DashboardService } from "@/services/dashboard.service";

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard", "stats"],
    queryFn: () => DashboardService.getStats(),
  });
}

export function useLeadsBySource() {
  return useQuery({
    queryKey: ["dashboard", "sources"],
    queryFn: () => DashboardService.getLeadsBySource(),
  });
}

export function useLeadsByStatus() {
  return useQuery({
    queryKey: ["dashboard", "status"],
    queryFn: () => DashboardService.getLeadsByStatus(),
  });
}

export function useRecentLeads() {
  return useQuery({
    queryKey: ["dashboard", "recent-leads"],
    queryFn: () => DashboardService.getRecentLeads(),
  });
}

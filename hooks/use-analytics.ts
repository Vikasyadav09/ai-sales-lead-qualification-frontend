import { useQuery } from "@tanstack/react-query";
import { AnalyticsService } from "@/services/analytics.service";

export function useAnalyticsStats() {
  return useQuery({
    queryKey: ["analytics", "stats"],
    queryFn: () => AnalyticsService.getStats(),
  });
}

export function useAnalyticsSources() {
  return useQuery({
    queryKey: ["analytics", "sources"],
    queryFn: () => AnalyticsService.getSourceAnalysis(),
  });
}

export function useAnalyticsStatus() {
  return useQuery({
    queryKey: ["analytics", "status"],
    queryFn: () => AnalyticsService.getStatusAnalysis(),
  });
}

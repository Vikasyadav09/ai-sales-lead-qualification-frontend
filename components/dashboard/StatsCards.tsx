"use client";

import { useDashboardStats } from "@/hooks/use-dashboard";
import { Users, UserCheck, UserX, Target, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function StatsCards() {
  const { data: stats, isLoading } = useDashboardStats();

  if (isLoading || !stats) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  const items = [
    {
      title: "Total Leads",
      value: stats.total_leads,
      icon: Users,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Hot Leads",
      value: stats.hot_leads,
      icon: Target,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
    },
    {
      title: "Warm Leads",
      value: stats.warm_leads,
      icon: Activity,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      title: "Cold Leads",
      value: stats.cold_leads,
      icon: UserX,
      color: "text-slate-500",
      bg: "bg-slate-500/10",
    },
    {
      title: "Avg Score",
      value: stats.average_score.toFixed(1),
      icon: UserCheck,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {items.map((item) => (
        <Card key={item.title} className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            <div className={`rounded-md p-2 ${item.bg}`}>
              <item.icon className={`h-4 w-4 ${item.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
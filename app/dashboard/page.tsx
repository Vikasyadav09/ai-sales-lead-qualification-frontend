"use client";

import StatsCards from "@/components/dashboard/StatsCards";
import SourceChart from "@/components/dashboard/SourceChart";
import StatusChart from "@/components/dashboard/StatusChart";
import RecentLeadsTable from "@/components/dashboard/RecentLeadsTable";
import { useAuthStore } from "@/store/auth-store";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">
          Welcome back, {user?.full_name?.split(" ")[0] || "User"}
        </h2>
      </div>

      <StatsCards />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <StatusChart />
        </div>
        <div className="lg:col-span-3">
          <SourceChart />
        </div>
      </div>

      <div className="mt-8">
        <RecentLeadsTable />
      </div>
    </div>
  );
}
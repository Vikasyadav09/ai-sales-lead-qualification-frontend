"use client";

import { useRecentLeads } from "@/hooks/use-dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

export default function RecentLeadsTable() {
  const { data: leads, isLoading } = useRecentLeads();

  if (isLoading || !leads) {
    return <Skeleton className="h-[400px] w-full rounded-xl" />;
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "NEW":
        return <Badge variant="secondary">New</Badge>;
      case "CONTACTED":
        return <Badge variant="outline" className="text-blue-500">Contacted</Badge>;
      case "QUALIFIED":
        return <Badge variant="outline" className="text-emerald-500 border-emerald-200 bg-emerald-50">Qualified</Badge>;
      case "PROPOSAL_SENT":
        return <Badge variant="outline" className="text-purple-500">Proposal</Badge>;
      case "NEGOTIATION":
        return <Badge variant="outline" className="text-orange-500">Negotiation</Badge>;
      case "WON":
        return <Badge className="bg-emerald-500 hover:bg-emerald-600">Won</Badge>;
      case "LOST":
        return <Badge variant="destructive">Lost</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-rose-500 font-bold";
    if (score >= 50) return "text-orange-500 font-semibold";
    return "text-slate-500";
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Leads</CardTitle>
          <Link href="/dashboard/leads" className="text-sm text-primary hover:underline">
            View all
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        {leads.length === 0 ? (
          <div className="flex h-32 items-center justify-center text-muted-foreground">
            No recent leads
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Company</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Score</th>
                  <th className="pb-3 font-medium text-right">Added</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                    <td className="py-3">
                      <Link href={`/dashboard/leads/${lead.id}`} className="font-medium hover:underline">
                        {lead.first_name} {lead.last_name}
                      </Link>
                    </td>
                    <td className="py-3 text-muted-foreground">{lead.company || "-"}</td>
                    <td className="py-3">{getStatusBadge(lead.status)}</td>
                    <td className="py-3">
                      <span className={getScoreColor(lead.lead_score)}>
                        {lead.lead_score}
                      </span>
                    </td>
                    <td className="py-3 text-right text-muted-foreground">
                      {formatDistanceToNow(new Date(lead.created_at), { addSuffix: true })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
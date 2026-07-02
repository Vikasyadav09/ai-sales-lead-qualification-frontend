"use client";

import { useTimeline } from "@/hooks/use-activities";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";
import { CheckCircle2, UserPlus, RefreshCcw, BrainCircuit, Mail, FileText, Bot } from "lucide-react";

export default function LeadActivities({ leadId }: { leadId: string }) {
  const { data: activities, isLoading } = useTimeline(leadId);

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-20 w-full" />
        ))}
      </div>
    );
  }

  if (!activities || activities.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground border rounded-lg bg-card">
        No activities recorded yet.
      </div>
    );
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "LEAD_CREATED": return <UserPlus className="h-4 w-4 text-blue-500" />;
      case "STATUS_CHANGED": return <RefreshCcw className="h-4 w-4 text-orange-500" />;
      case "AI_SCORE_GENERATED": return <BrainCircuit className="h-4 w-4 text-purple-500" />;
      case "EMAIL_GENERATED": return <Mail className="h-4 w-4 text-emerald-500" />;
      case "SUMMARY_GENERATED": return <FileText className="h-4 w-4 text-blue-400" />;
      case "INTELLIGENCE_REPORT_GENERATED": return <Bot className="h-4 w-4 text-rose-500" />;
      case "ASSIGNED": return <UserPlus className="h-4 w-4 text-indigo-500" />;
      default: return <CheckCircle2 className="h-4 w-4 text-slate-500" />;
    }
  };

  return (
    <div className="relative border-l border-muted ml-3 space-y-8 pb-4">
      {activities.map((activity) => (
        <div key={activity.id} className="relative pl-6">
          <span className="absolute -left-3 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-background border shadow-sm">
            {getActivityIcon(activity.activity_type)}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-medium">
              {activity.activity_type.replace(/_/g, " ")}
            </span>
            <span className="text-sm text-muted-foreground mt-1">
              {activity.description || "No description"}
            </span>
            <span className="text-xs text-muted-foreground mt-2">
              {formatDistanceToNow(new Date(activity.created_at), { addSuffix: true })}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

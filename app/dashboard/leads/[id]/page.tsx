"use client";

import { useLead } from "@/hooks/use-leads";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LeadOverview from "@/components/leads/lead-overview";
import LeadActivities from "@/components/leads/lead-activities";
import LeadAiInsights from "@/components/leads/lead-ai-insights";
import LeadNotes from "@/components/leads/lead-notes";
import LeadScoreBadge from "@/components/leads/lead-score-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, UserPlus, Edit } from "lucide-react";
import Link from "next/link";
import { use, useState } from "react";
import AssignLeadModal from "@/components/leads/assign-lead-modal";
import EditLeadModal from "@/components/leads/edit-lead-modal";

export default function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const id = unwrappedParams.id;
  
  const { data: lead, isLoading } = useLead(id);
  const [assignOpen, setAssignOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  if (isLoading || !lead) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "NEW": return <Badge variant="secondary">New</Badge>;
      case "CONTACTED": return <Badge variant="outline" className="text-blue-500">Contacted</Badge>;
      case "QUALIFIED": return <Badge variant="outline" className="text-emerald-500 bg-emerald-50">Qualified</Badge>;
      case "PROPOSAL_SENT": return <Badge variant="outline" className="text-purple-500">Proposal</Badge>;
      case "NEGOTIATION": return <Badge variant="outline" className="text-orange-500">Negotiation</Badge>;
      case "WON": return <Badge className="bg-emerald-500">Won</Badge>;
      case "LOST": return <Badge variant="destructive">Lost</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/leads">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight">
              {lead.first_name} {lead.last_name}
            </h2>
            {getStatusBadge(lead.status)}
            <LeadScoreBadge score={lead.lead_score} />
          </div>
          <p className="text-muted-foreground">{lead.job_title} {lead.company ? `at ${lead.company}` : ""}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setAssignOpen(true)}>
            <UserPlus className="mr-2 h-4 w-4" />
            Assign
          </Button>
          <Button onClick={() => setEditOpen(true)}>
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full justify-start border-b rounded-none h-12 bg-transparent p-0">
          <TabsTrigger 
            value="overview" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-6"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger 
            value="activities"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-6"
          >
            Activities
          </TabsTrigger>
          <TabsTrigger 
            value="ai-insights"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-6"
          >
            AI Insights
          </TabsTrigger>
          <TabsTrigger 
            value="notes"
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-6"
          >
            Notes
          </TabsTrigger>
        </TabsList>
        <div className="mt-6">
          <TabsContent value="overview">
            <LeadOverview lead={lead} />
          </TabsContent>
          <TabsContent value="activities">
            <LeadActivities leadId={lead.id} />
          </TabsContent>
          <TabsContent value="ai-insights">
            <LeadAiInsights lead={lead} />
          </TabsContent>
          <TabsContent value="notes">
            <LeadNotes leadId={lead.id} />
          </TabsContent>
        </div>
      </Tabs>

      {assignOpen && (
        <AssignLeadModal leadId={lead.id} open={assignOpen} onOpenChange={setAssignOpen} />
      )}
      {editOpen && (
        <EditLeadModal lead={lead} open={editOpen} onOpenChange={setEditOpen} />
      )}
    </div>
  );
}
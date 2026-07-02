"use client";

import { Lead } from "@/types/lead";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRescoreLead, useGenerateSummary, useGenerateEmailDraft, useGenerateIntelligence } from "@/hooks/use-leads";
import { BrainCircuit, Mail, FileText, Bot, Loader2, Sparkles } from "lucide-react";

export default function LeadAiInsights({ lead }: { lead: Lead }) {
  const { mutate: rescore, isPending: isRescoring } = useRescoreLead();
  const { mutate: generateSummary, isPending: isSummarizing } = useGenerateSummary();
  const { mutate: generateEmail, isPending: isEmailing } = useGenerateEmailDraft();
  const { mutate: generateIntelligence, isPending: isIntel } = useGenerateIntelligence();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-primary" />
              Qualification Score
            </CardTitle>
            <CardDescription>AI-generated lead qualification</CardDescription>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => rescore(lead.id)}
            disabled={isRescoring}
          >
            {isRescoring ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCcw className="mr-2 h-4 w-4" />}
            Rescore
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold">{lead.lead_score}</span>
            <span className="text-sm font-medium text-muted-foreground">/ 100</span>
          </div>
          
          <div className="space-y-2">
            <p className="text-sm font-medium">Category</p>
            <div className="text-sm bg-muted p-3 rounded-md">{lead.ai_category || "Not categorized yet"}</div>
          </div>
          
          <div className="space-y-2">
            <p className="text-sm font-medium">Reasoning</p>
            <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md min-h-[60px]">
              {lead.ai_reason || "No reasoning generated yet. Click Rescore to generate."}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Lead Summary
            </CardTitle>
            <CardDescription>AI-generated brief overview</CardDescription>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => generateSummary(lead.id)}
            disabled={isSummarizing}
          >
            {isSummarizing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Generate
          </Button>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground whitespace-pre-wrap bg-muted/30 p-4 rounded-md min-h-[150px]">
            {lead.ai_summary || "No summary generated yet. Click Generate to create one."}
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              Intelligence Report
            </CardTitle>
            <CardDescription>Deep analysis and recommended actions</CardDescription>
          </div>
          <Button 
            variant="default" 
            size="sm" 
            onClick={() => generateIntelligence(lead.id)}
            disabled={isIntel}
          >
            {isIntel ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Generate Intelligence Report
          </Button>
        </CardHeader>
        <CardContent>
          {/* Note: In a full app, the intelligence report might be saved to the lead or returned immediately. 
              Here we just trigger the endpoint. If it returns data immediately without saving, 
              we'd need local state, but usually the backend updates the lead or an activity. */}
          <div className="text-sm text-muted-foreground bg-muted/30 p-6 rounded-md text-center border-dashed border-2">
            Intelligence reports provide deep insights into the lead's company, potential risks, 
            and a prioritized action plan. Click the button above to generate a new report.
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              Email Draft
            </CardTitle>
            <CardDescription>Personalized outreach email</CardDescription>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => generateEmail(lead.id)}
            disabled={isEmailing}
          >
            {isEmailing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Generate Draft
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium">Subject</p>
            <div className="text-sm bg-muted p-3 rounded-md font-semibold">
              {lead.email_subject || "No draft generated"}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">Body</p>
            <div className="text-sm whitespace-pre-wrap text-muted-foreground bg-muted/30 p-4 rounded-md min-h-[150px]">
              {lead.email_body || "Click generate to create a personalized email draft based on the lead's profile and AI insights."}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
// Fix imports
import { RefreshCcw } from "lucide-react";

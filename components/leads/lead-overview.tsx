"use client";

import { Lead } from "@/types/lead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { Mail, Phone, Building2, Briefcase, Globe, User } from "lucide-react";

export default function LeadOverview({ lead }: { lead: Lead }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <User className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Full Name</p>
              <p className="text-sm text-muted-foreground">
                {lead.first_name} {lead.last_name}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Email</p>
              <p className="text-sm text-muted-foreground">
                {lead.email || "Not provided"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Phone</p>
              <p className="text-sm text-muted-foreground">
                {lead.phone || "Not provided"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Company Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Company</p>
              <p className="text-sm text-muted-foreground">
                {lead.company || "Not provided"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Briefcase className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Job Title</p>
              <p className="text-sm text-muted-foreground">
                {lead.job_title || "Not provided"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Lead Source</p>
              <p className="text-sm text-muted-foreground">
                {lead.source || "Unknown"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="text-lg">System Information</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium">Created At</p>
            <p className="text-sm text-muted-foreground">
              {format(new Date(lead.created_at), "PPp")}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">Last Updated</p>
            <p className="text-sm text-muted-foreground">
              {format(new Date(lead.updated_at), "PPp")}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">Lead ID</p>
            <p className="text-sm text-muted-foreground font-mono">{lead.id}</p>
          </div>
          <div>
            <p className="text-sm font-medium">Assigned To</p>
            <p className="text-sm text-muted-foreground">
              {lead.assigned_to || "Unassigned"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

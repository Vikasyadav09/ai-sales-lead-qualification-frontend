"use client";

import { Lead } from "@/types/lead";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import LeadScoreBadge from "./lead-score-badge";
import { MoreHorizontal, Trash2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import DeleteLeadDialog from "./delete-lead-dialog";

interface LeadTableProps {
  leads: Lead[];
  isLoading: boolean;
}

export default function LeadTable({ leads, isLoading }: LeadTableProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null);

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

  if (isLoading) {
    return (
      <div className="p-4 space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="p-12 text-center text-muted-foreground">
        No leads found matching your criteria.
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50 text-left text-muted-foreground">
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Company</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Score</th>
              <th className="px-4 py-3 font-medium">Added</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <Link href={`/dashboard/leads/${lead.id}`} className="font-medium text-foreground hover:text-primary hover:underline">
                      {lead.first_name} {lead.last_name}
                    </Link>
                    <span className="text-xs text-muted-foreground">{lead.email}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{lead.company || "-"}</td>
                <td className="px-4 py-3">{getStatusBadge(lead.status)}</td>
                <td className="px-4 py-3">
                  <LeadScoreBadge score={lead.lead_score} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {formatDistanceToNow(new Date(lead.created_at), { addSuffix: true })}
                </td>
                <td className="px-4 py-3 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/dashboard/leads/${lead.id}`}>
                          View details
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        onClick={() => setDeleteId(lead.id)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DeleteLeadDialog 
        id={deleteId} 
        open={!!deleteId} 
        onOpenChange={(open) => !open && setDeleteId(null)} 
      />
    </>
  );
}
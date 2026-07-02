"use client";

import { useLeads } from "@/hooks/use-leads";
import { useLeadStore } from "@/store/lead-store";
import LeadFilters from "@/components/leads/lead-filters";
import LeadTable from "@/components/leads/lead-table";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export default function LeadsPage() {
  const filters = useLeadStore((state) => state.filters);
  const { data, isLoading } = useLeads(filters);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Leads</h2>
          <p className="text-muted-foreground mt-1">
            Manage and track your sales pipeline
          </p>
        </div>
        <Link href="/dashboard/leads/create">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Lead
          </Button>
        </Link>
      </div>

      <div className="bg-card shadow-sm rounded-xl border">
        <div className="p-4 border-b">
          <LeadFilters />
        </div>
        <div className="p-0">
          <LeadTable leads={data?.items || []} isLoading={isLoading} />
        </div>
        
        {data && data.total > 0 && (
          <div className="p-4 border-t flex items-center justify-between text-sm text-muted-foreground">
            <div>
              Showing {((data.page - 1) * data.page_size) + 1} to {Math.min(data.page * data.page_size, data.total)} of {data.total} entries
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={data.page === 1}
                onClick={() => useLeadStore.getState().setPage(data.page - 1)}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={data.page * data.page_size >= data.total}
                onClick={() => useLeadStore.getState().setPage(data.page + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
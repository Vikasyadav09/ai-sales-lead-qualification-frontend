"use client";

import { useLeadStore } from "@/store/lead-store";
import { useDebounce } from "@/hooks/use-debounce";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LeadStatus } from "@/types/lead";
import { useEffect, useState } from "react";

export default function LeadFilters() {
  const { filters, setSearch, setStatus, resetFilters } = useLeadStore();
  const [localSearch, setLocalSearch] = useState(filters.search || "");
  const debouncedSearch = useDebounce(localSearch, 500);

  useEffect(() => {
    setSearch(debouncedSearch);
  }, [debouncedSearch, setSearch]);

  const hasActiveFilters = !!filters.search || !!filters.status;

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center">
      <div className="relative w-full sm:w-72">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search leads..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          className="pl-9 w-full"
        />
      </div>

      <div className="flex gap-2 w-full sm:w-auto ml-auto">
        <Select
          value={filters.status || "all"}
          onValueChange={(val) => setStatus(val === "all" ? undefined : (val as LeadStatus))}
        >
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value={LeadStatus.NEW}>New</SelectItem>
            <SelectItem value={LeadStatus.CONTACTED}>Contacted</SelectItem>
            <SelectItem value={LeadStatus.QUALIFIED}>Qualified</SelectItem>
            <SelectItem value={LeadStatus.PROPOSAL_SENT}>Proposal Sent</SelectItem>
            <SelectItem value={LeadStatus.NEGOTIATION}>Negotiation</SelectItem>
            <SelectItem value={LeadStatus.WON}>Won</SelectItem>
            <SelectItem value={LeadStatus.LOST}>Lost</SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            onClick={() => {
              resetFilters();
              setLocalSearch("");
            }}
            className="px-3"
          >
            <X className="h-4 w-4 mr-2" />
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}

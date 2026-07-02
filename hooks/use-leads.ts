import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LeadService } from "@/services/lead.service";
import type { LeadCreate, LeadUpdate, LeadFilter, LeadStatusUpdate, LeadAssignRequest } from "@/types/lead";
import { toast } from "sonner";

export function useLeads(filters: LeadFilter) {
  return useQuery({
    queryKey: ["leads", filters],
    queryFn: () => LeadService.getLeads(filters),
  });
}

export function useLead(id: string) {
  return useQuery({
    queryKey: ["lead", id],
    queryFn: () => LeadService.getLead(id),
    enabled: !!id,
  });
}

export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LeadCreate) => LeadService.createLead(data),
    onSuccess: () => {
      toast.success("Lead created successfully");
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to create lead");
    },
  });
}

export function useUpdateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: LeadUpdate }) => LeadService.updateLead(id, data),
    onSuccess: (data) => {
      toast.success("Lead updated successfully");
      queryClient.invalidateQueries({ queryKey: ["lead", data.id] });
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to update lead");
    },
  });
}

export function useDeleteLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => LeadService.deleteLead(id),
    onSuccess: (_, id) => {
      toast.success("Lead deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.removeQueries({ queryKey: ["lead", id] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to delete lead");
    },
  });
}

export function useUpdateLeadStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: LeadStatusUpdate }) => LeadService.updateLeadStatus(id, data),
    onSuccess: (data) => {
      toast.success("Lead status updated");
      queryClient.invalidateQueries({ queryKey: ["lead", data.id] });
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.invalidateQueries({ queryKey: ["timeline", data.id] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to update status");
    },
  });
}

export function useAssignLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: LeadAssignRequest }) => LeadService.assignLead(id, data),
    onSuccess: (data) => {
      toast.success("Lead assigned successfully");
      queryClient.invalidateQueries({ queryKey: ["lead", data.id] });
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.invalidateQueries({ queryKey: ["timeline", data.id] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to assign lead");
    },
  });
}

export function useRescoreLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => LeadService.rescoreLead(id),
    onSuccess: (data) => {
      toast.success("Lead rescored successfully");
      queryClient.invalidateQueries({ queryKey: ["lead", data.id] });
      queryClient.invalidateQueries({ queryKey: ["timeline", data.id] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to rescore lead");
    },
  });
}

export function useGenerateSummary() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => LeadService.generateSummary(id),
    onSuccess: (_, id) => {
      toast.success("Summary generated successfully");
      queryClient.invalidateQueries({ queryKey: ["lead", id] });
      queryClient.invalidateQueries({ queryKey: ["timeline", id] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to generate summary");
    },
  });
}

export function useGenerateEmailDraft() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => LeadService.generateEmailDraft(id),
    onSuccess: (_, id) => {
      toast.success("Email draft generated successfully");
      queryClient.invalidateQueries({ queryKey: ["lead", id] });
      queryClient.invalidateQueries({ queryKey: ["timeline", id] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to generate email draft");
    },
  });
}

export function useGenerateIntelligence() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => LeadService.generateIntelligence(id),
    onSuccess: (_, id) => {
      toast.success("Intelligence report generated successfully");
      queryClient.invalidateQueries({ queryKey: ["lead", id] });
      queryClient.invalidateQueries({ queryKey: ["timeline", id] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to generate intelligence report");
    },
  });
}

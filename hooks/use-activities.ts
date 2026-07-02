import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { LeadService } from "@/services/lead.service";
import type { LeadNoteCreate } from "@/types/lead";
import { toast } from "sonner";

export function useTimeline(leadId: string) {
  return useQuery({
    queryKey: ["timeline", leadId],
    queryFn: () => LeadService.getTimeline(leadId),
    enabled: !!leadId,
  });
}

export function useNotes(leadId: string) {
  return useQuery({
    queryKey: ["notes", leadId],
    queryFn: () => LeadService.getNotes(leadId),
    enabled: !!leadId,
  });
}

export function useAddNote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: LeadNoteCreate }) => LeadService.addNote(id, data),
    onSuccess: (_, variables) => {
      toast.success("Note added successfully");
      queryClient.invalidateQueries({ queryKey: ["notes", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["timeline", variables.id] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to add note");
    },
  });
}

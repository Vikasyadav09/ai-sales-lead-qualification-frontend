import api from "@/lib/axios";
import type {
  Lead,
  LeadCreate,
  LeadUpdate,
  LeadListResponse,
  LeadFilter,
  LeadSummaryResponse,
  EmailDraftResponse,
  LeadIntelligenceResponse,
  LeadStatusUpdate,
  LeadAssignRequest,
  LeadNote,
  LeadNoteCreate,
  LeadActivity,
} from "@/types/lead";

export const LeadService = {
  async getLeads(filters?: LeadFilter): Promise<LeadListResponse> {
    const params = new URLSearchParams();
    if (filters?.status) params.append("status", filters.status);
    if (filters?.assigned_to) params.append("assigned_to", filters.assigned_to);
    if (filters?.company) params.append("company", filters.company);
    if (filters?.search) params.append("search", filters.search);
    if (filters?.page) params.append("page", String(filters.page));
    if (filters?.page_size) params.append("page_size", String(filters.page_size));

    const response = await api.get<LeadListResponse>("/leads", { params });
    return response.data;
  },

  async getLead(id: string): Promise<Lead> {
    const response = await api.get<Lead>(`/leads/${id}`);
    return response.data;
  },

  async createLead(data: LeadCreate): Promise<Lead> {
    const response = await api.post<Lead>("/leads", data);
    return response.data;
  },

  async updateLead(id: string, data: LeadUpdate): Promise<Lead> {
    const response = await api.put<Lead>(`/leads/${id}`, data);
    return response.data;
  },

  async deleteLead(id: string): Promise<void> {
    await api.delete(`/leads/${id}`);
  },

  async rescoreLead(id: string): Promise<Lead> {
    const response = await api.post<Lead>(`/leads/${id}/rescore`);
    return response.data;
  },

  async generateSummary(id: string): Promise<LeadSummaryResponse> {
    const response = await api.post<LeadSummaryResponse>(`/leads/${id}/summary`);
    return response.data;
  },

  async generateEmailDraft(id: string): Promise<EmailDraftResponse> {
    const response = await api.post<EmailDraftResponse>(`/leads/${id}/email-draft`);
    return response.data;
  },

  async generateIntelligence(id: string): Promise<LeadIntelligenceResponse> {
    const response = await api.post<LeadIntelligenceResponse>(`/leads/${id}/intelligence`);
    return response.data;
  },

  async updateLeadStatus(id: string, data: LeadStatusUpdate): Promise<Lead> {
    const response = await api.patch<Lead>(`/leads/${id}/status`, data);
    return response.data;
  },

  async assignLead(id: string, data: LeadAssignRequest): Promise<Lead> {
    const response = await api.patch<Lead>(`/leads/${id}/assign`, data);
    return response.data;
  },

  async addNote(id: string, data: LeadNoteCreate): Promise<LeadNote> {
    const response = await api.post<LeadNote>(`/leads/${id}/notes`, data);
    return response.data;
  },

  async getNotes(id: string): Promise<LeadNote[]> {
    const response = await api.get<LeadNote[]>(`/leads/${id}/notes`);
    return response.data;
  },

  async getTimeline(id: string): Promise<LeadActivity[]> {
    const response = await api.get<LeadActivity[]>(`/leads/${id}/timeline`);
    return response.data;
  },
};
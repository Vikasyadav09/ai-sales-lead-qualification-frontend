import api from "@/lib/axios";
import type {
  AuditLog,
  CsvImportResult,
  IntegrationConnection,
  KnowledgeDocument,
  KnowledgeSearchResult,
  LeadCaptureSource,
  Notification,
  Paginated,
  WidgetChatResponse,
  WidgetSession,
} from "@/types/platform";

export const PlatformService = {
  async importLeads(file: File): Promise<CsvImportResult> {
    const formData = new FormData();
    formData.append("file", file);
    const response = await api.post<CsvImportResult>("/leads/import", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  exportLeadsUrl(): string {
    const baseURL = api.defaults.baseURL || "";
    return `${baseURL}/leads/export`;
  },

  async getNotifications(page = 1): Promise<Paginated<Notification>> {
    const response = await api.get<Paginated<Notification>>("/notifications", {
      params: { page, page_size: 20 },
    });
    return response.data;
  },

  async getUnreadCount(): Promise<number> {
    const response = await api.get<{ unread_count: number }>("/notifications/unread-count");
    return response.data.unread_count;
  },

  async markNotificationRead(id: string): Promise<Notification> {
    const response = await api.patch<Notification>(`/notifications/${id}/read`);
    return response.data;
  },

  async getAuditLogs(params?: {
    action?: string;
    entity_type?: string;
    page?: number;
  }): Promise<Paginated<AuditLog>> {
    const response = await api.get<Paginated<AuditLog>>("/audit-logs", {
      params: { page_size: 20, ...params },
    });
    return response.data;
  },

  async getIntegrations(): Promise<IntegrationConnection[]> {
    const response = await api.get<IntegrationConnection[]>("/integrations");
    return response.data;
  },

  async connectIntegration(provider: string): Promise<IntegrationConnection> {
    const response = await api.post<IntegrationConnection>(`/integrations/${provider}/connect`, {
      field_mapping: {},
    });
    return response.data;
  },

  async disconnectIntegration(provider: string): Promise<IntegrationConnection> {
    const response = await api.post<IntegrationConnection>(`/integrations/${provider}/disconnect`);
    return response.data;
  },

  async syncIntegration(provider: string): Promise<{ status: string; message: string }> {
    const response = await api.post(`/integrations/${provider}/sync`);
    return response.data;
  },

  async getLeadCaptureSources(): Promise<LeadCaptureSource[]> {
    const response = await api.get<LeadCaptureSource[]>("/integrations/lead-capture/sources");
    return response.data;
  },

  async createLeadCaptureSource(provider: string, name: string): Promise<LeadCaptureSource> {
    const response = await api.post<LeadCaptureSource>("/integrations/lead-capture/sources", {
      provider,
      name,
      config: {},
    });
    return response.data;
  },

  async uploadKnowledgeDocument(file: File): Promise<KnowledgeDocument> {
    const formData = new FormData();
    formData.append("file", file);
    const response = await api.post<KnowledgeDocument>("/knowledge-base/documents", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  async getKnowledgeDocuments(): Promise<KnowledgeDocument[]> {
    const response = await api.get<KnowledgeDocument[]>("/knowledge-base/documents");
    return response.data;
  },

  async searchKnowledge(q: string): Promise<KnowledgeSearchResult[]> {
    const response = await api.get<KnowledgeSearchResult[]>("/knowledge-base/search", {
      params: { q },
    });
    return response.data;
  },

  async createWidgetSession(organization_id: string): Promise<WidgetSession> {
    const response = await api.post<WidgetSession>("/widget/session", {
      organization_id,
      visitor_id: `preview-${Date.now()}`,
    });
    return response.data;
  },

  async sendWidgetMessage(session_id: string, message: string): Promise<WidgetChatResponse> {
    const response = await api.post<WidgetChatResponse>("/widget/message", {
      session_id,
      message,
    });
    return response.data;
  },
};

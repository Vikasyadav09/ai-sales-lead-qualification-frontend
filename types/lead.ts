export enum LeadStatus {
  NEW = "NEW",
  CONTACTED = "CONTACTED",
  QUALIFIED = "QUALIFIED",
  PROPOSAL_SENT = "PROPOSAL_SENT",
  NEGOTIATION = "NEGOTIATION",
  WON = "WON",
  LOST = "LOST",
}

export interface Lead {
  id: string;
  organization_id: string;
  assigned_to: string | null;
  first_name: string;
  last_name: string | null;
  email: string | null;
  phone: string | null;
  company: string | null;
  job_title: string | null;
  source: string | null;
  status: LeadStatus;
  lead_score: number;
  ai_category: string | null;
  ai_reason: string | null;
  ai_summary: string | null;
  email_subject: string | null;
  email_body: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  is_deleted: boolean;
}

export interface LeadCreate {
  first_name: string;
  last_name?: string;
  email?: string;
  phone?: string;
  company?: string;
  job_title?: string;
  source?: string;
  assigned_to?: string;
  notes?: string;
}

export interface LeadUpdate {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  company?: string;
  job_title?: string;
  source?: string;
  assigned_to?: string;
  status?: LeadStatus;
  notes?: string;
  lead_score?: number;
}

export interface LeadListResponse {
  total: number;
  page: number;
  page_size: number;
  items: Lead[];
}

export interface LeadFilter {
  status?: LeadStatus;
  assigned_to?: string;
  company?: string;
  search?: string;
  page?: number;
  page_size?: number;
}

export interface LeadStatusUpdate {
  status: LeadStatus;
}

export interface LeadAssignRequest {
  assigned_to: string;
}

export interface LeadActivity {
  id: string;
  lead_id: string;
  user_id: string | null;
  activity_type: string;
  description: string | null;
  created_at: string;
}

export interface LeadNote {
  id: string;
  lead_id: string;
  user_id: string;
  note: string;
  created_at: string;
}

export interface LeadNoteCreate {
  note: string;
}

export interface LeadScoreResponse {
  lead_score: number;
  category: string;
  reason: string;
}

export interface LeadSummaryResponse {
  summary: string;
}

export interface EmailDraftResponse {
  subject: string;
  body: string;
}

export interface LeadIntelligenceResponse {
  summary: string;
  opportunity_level: string;
  risks: string[];
  recommended_actions: string[];
  follow_up_priority: string;
}

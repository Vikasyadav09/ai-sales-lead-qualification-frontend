export interface Paginated<T> {
  total: number;
  page: number;
  page_size: number;
  items: T[];
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message?: string | null;
  notification_type: string;
  is_read: boolean;
  read_at?: string | null;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_id?: string | null;
  action: string;
  entity_type?: string | null;
  entity_id?: string | null;
  description?: string | null;
  metadata_json?: Record<string, unknown> | null;
  created_at: string;
}

export interface IntegrationConnection {
  id: string;
  provider: string;
  status: string;
  field_mapping?: Record<string, unknown> | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LeadCaptureSource {
  id: string;
  provider: string;
  name: string;
  status: string;
  config?: Record<string, unknown> | null;
  created_at: string;
}

export interface KnowledgeDocument {
  id: string;
  filename: string;
  status: string;
  content_type?: string | null;
  created_at: string;
}

export interface KnowledgeSearchResult {
  document_id: string;
  filename: string;
  chunk: string;
  score: number;
}

export interface CsvImportResult {
  imported: number;
  errors: Array<{ row: number; error: string }>;
}

export interface WidgetSession {
  id: string;
  organization_id: string;
  visitor_id: string;
  visitor_email?: string | null;
  visitor_name?: string | null;
  status: string;
  created_at: string;
}

export interface WidgetMessage {
  id: string;
  conversation_id: string;
  sender: string;
  message: string;
  created_at: string;
}

export interface WidgetChatResponse {
  user_message: WidgetMessage;
  bot_message: WidgetMessage;
}

export interface ProfileSettings {
  full_name: string;
  email: string;
}

export interface OrganizationSettings {
  name: string;
  domain: string | null;
}

export interface NotificationSettings {
  email_notifications: boolean;
  lead_assignments: boolean;
  ai_completions: boolean;
  daily_digest: boolean;
}

export interface SecuritySettings {
  current_password: string;
  new_password: string;
  confirm_password: string;
}

export interface AISettings {
  auto_score: boolean;
  auto_summary: boolean;
  scoring_model: string;
}

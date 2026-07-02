export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

export interface RegisterRequest {
  email: string;
  full_name: string;
  password: string;
  organization_id: string;
  role_id: string;
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  organization_id: string;
  role_id: string;
  is_active: boolean;
}

export interface TokenPayload {
  sub: string;
  user_id: string;
  organization_id: string;
  role_id: string;
  exp: number;
}
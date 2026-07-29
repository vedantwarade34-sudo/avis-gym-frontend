export interface HealthStatus {
  status: string;
}

export interface CreateLeadRequest {
  /** @minLength 1 */
  name: string;
  email: string;
  phone?: string;
  message?: string;
  program?: string;
}

export interface LeadResponse {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  message?: string | null;
  program?: string | null;
  createdAt: string;
}

export interface ErrorResponse {
  error: string;
}

export interface AdminLoginRequest {
  password: string;
}

export interface AdminLoginResponse {
  token: string;
}

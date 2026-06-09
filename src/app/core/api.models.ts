export type UserRole = 'USER' | 'ADMIN';

export interface Organization {
  id?: number;
  name?: string;
  logo?: string;
  themeColor?: string;
  email?: string;
}

export interface Child {
  id?: number;
  name?: string;
  birthDate?: string;
  gender?: string;
  healthStatus?: string;
  schoolStatus?: string;
  organization?: Organization;
}

export interface User {
  id?: number;
  name?: string;
  email?: string;
  password?: string;
  role?: UserRole;
  organization?: Organization;
}

export interface RegisterRequest {
  name?: string;
  email?: string;
  password?: string;
  role?: string;
  organizationId?: number;
}

export interface LoginRequest {
  email?: string;
  password?: string;
}

export interface AuthResponse {
  token?: string;
}

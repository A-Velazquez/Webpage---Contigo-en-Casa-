export type UserRole = 'user' | 'admin';
export type UserStatus = 'active' | 'disabled';

export interface AuthUser {
  id: string;
  nombre: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export interface AuthResponse {
  message?: string;
  user?: AuthUser;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  nombre: string;
  email: string;
  password: string;
}

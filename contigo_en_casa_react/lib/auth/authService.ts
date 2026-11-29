import { apiRequest } from '@/lib/api/apiClient';
import type { AuthResponse, LoginCredentials, RegisterCredentials } from '@/types/auth';

export function loginUser(credentials: LoginCredentials): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export function registerUser(credentials: RegisterCredentials): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export function getCurrentUser(): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/me');
}

export function logoutUser(): Promise<{ message: string }> {
  return apiRequest<{ message: string }>('/auth/logout', { method: 'POST' });
}

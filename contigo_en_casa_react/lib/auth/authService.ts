import { apiRequest } from '@/lib/api/apiClient';
import type {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
} from '@/types/auth';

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
  return apiRequest<{ message: string }>('/auth/logout', {
    method: 'POST',
  });
}

// Actualizar nombre y correo del usuario autenticado.
export function updateCurrentUser(data: {
  nombre: string;
  email: string;
}): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/me', {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

// Cambiar contraseña.
export function changeCurrentPassword(data: {
  currentPassword: string;
  newPassword: string;
}): Promise<{ message: string }> {
  return apiRequest<{ message: string }>('/auth/me/password', {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}
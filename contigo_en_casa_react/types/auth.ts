export interface AuthUser { id: string; nombre: string; email: string; }
export interface AuthResponse { message?: string; user?: AuthUser; }
export interface LoginCredentials { email: string; password: string; }
export interface RegisterCredentials { nombre: string; email: string; password: string; }

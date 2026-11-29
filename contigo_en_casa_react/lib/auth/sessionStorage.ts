import type { AuthUser } from "@/types/auth";
const STORAGE_KEY = "cec_usuario";
export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try { const raw = window.localStorage.getItem(STORAGE_KEY); if (!raw) return null; const value = JSON.parse(raw) as AuthUser; if (!value || typeof value.nombre !== "string" || typeof value.email !== "string") return null; return value; }
  catch { return null; }
}
export function saveStoredUser(user: AuthUser): void { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user)); }
export function clearStoredUser(): void { window.localStorage.removeItem(STORAGE_KEY); }

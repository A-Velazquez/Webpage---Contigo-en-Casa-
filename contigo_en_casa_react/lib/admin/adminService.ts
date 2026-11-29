import { apiRequest } from "@/lib/api/apiClient";
import type {
  AdminNotice,
  AdminNoticeInput,
  AdminUser,
} from "@/types/admin";

// Obtener todos los avisos, publicados y ocultos.
export function getAdminNotices(): Promise<{
  notices: AdminNotice[];
}> {
  return apiRequest<{ notices: AdminNotice[] }>("/api/admin/notices");
}

// Crear un aviso.
export function createAdminNotice(
  data: AdminNoticeInput
): Promise<{
  message: string;
  notice: AdminNotice;
}> {
  return apiRequest<{
    message: string;
    notice: AdminNotice;
  }>("/api/admin/notices", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// Actualizar un aviso.
export function updateAdminNotice(
  id: string,
  data: Partial<AdminNoticeInput>
): Promise<{
  message: string;
  notice: AdminNotice;
}> {
  return apiRequest<{
    message: string;
    notice: AdminNotice;
  }>(`/api/admin/notices/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

// Eliminar un aviso.
export function deleteAdminNotice(
  id: string
): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(
    `/api/admin/notices/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    }
  );
}

// Consultar usuarios registrados.
export function getAdminUsers(): Promise<{
  users: AdminUser[];
}> {
  return apiRequest<{ users: AdminUser[] }>("/api/admin/users");
}

// Activar o deshabilitar una cuenta.
export function updateAdminUserStatus(
  id: string,
  status: "active" | "disabled"
): Promise<{
  message: string;
  user: AdminUser;
}> {
  return apiRequest<{
    message: string;
    user: AdminUser;
  }>(`/api/admin/users/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
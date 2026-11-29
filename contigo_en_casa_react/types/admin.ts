
export type NoticeCategory =
  | "general"
  | "rehabilitacion"
  | "nutricion"
  | "bienestar"
  | "actividades";

export interface AdminNotice {
  _id: string;
  titulo: string;
  mensaje: string;
  categoria: NoticeCategory;
  activo: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminNoticeInput {
  titulo: string;
  mensaje: string;
  categoria: NoticeCategory;
  activo: boolean;
}

export interface AdminUser {
  id: string;
  nombre: string;
  email: string;
  role: "user" | "admin";
  status: "active" | "disabled";
  createdAt: string;
}

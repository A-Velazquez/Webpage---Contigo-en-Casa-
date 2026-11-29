export type VideoCategory = "todos" | "terapia" | "nutricion" | "cuidador";
export interface Video {
  id: string; titulo: string; descripcion: string; categoria: Exclude<VideoCategory, "todos">;
  etiquetas?: string[]; duracion?: string; duracionSegundos?: number; miniatura?: string;
  videoUrl?: string; embedUrl?: string; pagina?: string; fuente?: string; autor?: string; licencia?: string; anio?: number | null;
}
export interface VideoApiResponse { exito: boolean; total: number; consulta: string; categoria: string; videos: Video[]; }
export interface VideoCatalog { videos: Video[]; total?: number; categorias?: Record<string, { nombre: string; icono: string }>; }

import { apiRequest } from "@/lib/api/apiClient";
import { filterVideos } from "@/lib/videos/videoFilter";
import type { Video, VideoApiResponse, VideoCategory, VideoCatalog } from "@/types/video";
type Options = { query: string; category: VideoCategory; signal?: AbortSignal };
export type VideoResult = { videos: Video[]; source: "api" | "catalog"; warning?: string };
export async function getVideos(options: Options): Promise<VideoResult> {
  const params = new URLSearchParams(); if (options.query.trim()) params.set("q", options.query.trim()); params.set("categoria", options.category);
  try {
    const response = await apiRequest<VideoApiResponse>(`/api/videos?${params.toString()}`, { signal: options.signal });
    if (!Array.isArray(response.videos)) throw new Error("La respuesta de la API no contiene una lista de videos.");
    return { videos: response.videos, source: "api" };
  } catch (error) {
    if (options.signal?.aborted) throw error;
    const response = await fetch("/data/videos.json", { signal: options.signal, cache: "no-store" });
    if (!response.ok) throw new Error("No fue posible cargar la videoteca desde la API ni desde el catálogo local.");
    const catalog = await response.json() as VideoCatalog;
    const videos = Array.isArray(catalog.videos) ? catalog.videos : [];
    return { videos: filterVideos(videos, options.query, options.category), source: "catalog", warning: "No se pudo conectar con la API. Se muestran los videos del catálogo local, que puede no incluir resultados recientes." };
  }
}

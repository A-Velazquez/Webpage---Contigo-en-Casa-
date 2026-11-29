import type { Video, VideoCategory } from "@/types/video";
function normalizeText(value: string): string { return String(value || "").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
export function filterVideos(videos: Video[], query: string, category: VideoCategory): Video[] {
  const words = normalizeText(query.trim()).replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((word) => word.length > 2);
  return videos.filter((video) => {
    if (category !== "todos" && video.categoria !== category) return false;
    if (!words.length) return true;
    const text = normalizeText([video.titulo, video.descripcion, ...(video.etiquetas || [])].join(" "));
    return words.some((word) => text.includes(word));
  });
}

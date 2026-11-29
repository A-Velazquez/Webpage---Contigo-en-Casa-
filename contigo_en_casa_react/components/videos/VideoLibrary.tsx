"use client";
import { useEffect, useState } from "react";
import { getVideos } from "@/lib/videos/videoService";
import type { Video, VideoCategory } from "@/types/video";
import VideoCard from "@/components/videos/VideoCard";
import VideoModal from "@/components/videos/VideoModal";
const categories: { id: VideoCategory; label: string; icon?: string }[] = [
  { id: "todos", label: "Todos" }, { id: "terapia", label: "Masajes y Terapia", icon: "bi-activity" },
  { id: "nutricion", label: "Nutrición", icon: "bi-apple" }, { id: "cuidador", label: "Para el Cuidador", icon: "bi-heart" },
];
export default function VideoLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<VideoCategory>("todos");
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [warning, setWarning] = useState("");
  const [error, setError] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      setLoading(true); setError("");
      getVideos({ query, category, signal: controller.signal }).then((result) => { setVideos(result.videos); setWarning(result.warning || ""); }).catch((reason: unknown) => {
        if (controller.signal.aborted) return;
        setVideos([]); setWarning(""); setError(reason instanceof Error ? reason.message : "No fue posible cargar los videos.");
      }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    }, query.trim() ? 350 : 0);
    return () => { window.clearTimeout(timeout); controller.abort(); };
  }, [query, category]);
  return <>
    <section className="card border-0 shadow-sm p-4 mb-4 rounded-4" aria-label="Buscar y filtrar videos"><div className="row g-3 align-items-center">
      <div className="col-md-5"><label htmlFor="video-search" className="form-label fw-bold fs-5 text-dark"><i className="bi bi-search text-primary me-1" aria-hidden="true" />Buscar tema:</label><div className="input-group input-group-lg"><input id="video-search" type="search" className="form-control border-2" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ej. espalda, piernas, alimentación..." autoComplete="off" />{query && <button className="btn btn-outline-secondary" type="button" onClick={() => setQuery("")} aria-label="Borrar búsqueda"><i className="bi bi-x-lg" aria-hidden="true" /></button>}</div></div>
      <div className="col-md-7"><span className="form-label fw-bold fs-5 text-dark d-block"><i className="bi bi-funnel-fill text-primary me-1" aria-hidden="true" />Filtrar por categoría:</span><div className="d-flex flex-wrap gap-2">{categories.map((item) => <button key={item.id} type="button" className={`btn btn-outline-primary rounded-pill${category === item.id ? " active fw-bold" : ""}`} aria-pressed={category === item.id} onClick={() => setCategory(item.id)}>{item.icon && <i className={`bi ${item.icon} me-1`} aria-hidden="true" />}{item.label}</button>)}</div></div>
    </div>{warning && <div className="alert alert-warning mt-3 mb-0 py-2 small" role="status">{warning}</div>}</section>
    <p className="fw-bold text-dark mb-3" aria-live="polite">{loading ? "Buscando videos..." : error ? "No se pudieron cargar los videos" : videos.length === 1 ? "1 video encontrado" : `${videos.length} videos encontrados`}</p>
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    {loading ? <div className="row g-4" aria-label="Cargando videos">{[1,2,3].map((item) => <div className="col-md-6 col-lg-4" key={item}><div className="card border-0 shadow-sm rounded-4 overflow-hidden"><div className="placeholder-glow"><div className="placeholder video-thumb-placeholder" /><div className="card-body p-4"><span className="placeholder col-6 mb-2" /><h2 className="h5 placeholder-glow"><span className="placeholder col-11" /></h2><p className="placeholder-glow"><span className="placeholder col-12" /><span className="placeholder col-8" /></p></div></div></div></div>)}</div>
      : videos.length ? <div className="row g-4">{videos.map((video) => <div className="col-md-6 col-lg-4" key={video.id}><VideoCard video={video} onPlay={setSelectedVideo} /></div>)}</div>
      : !error && <div className="text-center py-5"><i className="bi bi-search display-1 text-muted" aria-hidden="true" /><h2 className="fw-bold text-dark mt-3 h3">No encontramos videos con esa búsqueda</h2><p className="text-muted mb-0">Prueba con otras palabras como “espalda”, “piernas”, “higiene” o “nutrición”.</p></div>}
    <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
  </>;
}

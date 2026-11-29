"use client";
import { useEffect, useState } from "react";
import type { Video } from "@/types/video";
type Props = { video: Video | null; onClose: () => void };
export default function VideoModal({ video, onClose }: Props) {
  const [playbackError, setPlaybackError] = useState(false);
  useEffect(() => {
    if (!video) return;
    setPlaybackError(false);
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [video, onClose]);
  if (!video) return null;
  return <div className="video-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-modal-title">
      <header className="video-modal-header d-flex justify-content-between align-items-center border-bottom"><h2 id="video-modal-title" className="h5 fw-bold mb-0">{video.titulo}</h2><button type="button" className="btn-close" aria-label="Cerrar reproductor" onClick={onClose} /></header>
      <div className="video-modal-body">
        {video.videoUrl && !playbackError ? <video key={video.id} controls autoPlay playsInline preload="metadata" onError={() => setPlaybackError(true)}><source src={video.videoUrl} />Tu navegador no puede reproducir este video.</video> : video.embedUrl && !playbackError ? <iframe key={video.id} src={video.embedUrl} title={video.titulo} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen onError={() => setPlaybackError(true)} /> : <div className="bg-dark text-white rounded-3 p-5 text-center"><i className="bi bi-exclamation-circle display-4 mb-3" aria-hidden="true" /><p>{playbackError ? "No fue posible reproducir el video aquí." : "Este recurso no ofrece un archivo para reproducir aquí."}</p>{video.pagina && <a href={video.pagina} target="_blank" rel="noopener noreferrer" className="btn btn-warning">Abrir video en su fuente</a>}</div>}
        {video.descripcion && <p className="text-muted mt-3 mb-2">{video.descripcion}</p>}
        <ul className="list-unstyled small mb-0">{video.fuente && <li><strong>Fuente:</strong> {video.fuente}</li>}{video.autor && <li><strong>Autor:</strong> {video.autor}</li>}{video.licencia && <li><strong>Licencia:</strong> {video.licencia}</li>}{video.anio && <li><strong>Año:</strong> {video.anio}</li>}</ul>
      </div>
      <footer className="video-modal-footer border-top d-flex justify-content-end"><button type="button" className="btn btn-secondary rounded-pill px-4" onClick={onClose}>Cerrar</button></footer>
    </section>
  </div>;
}

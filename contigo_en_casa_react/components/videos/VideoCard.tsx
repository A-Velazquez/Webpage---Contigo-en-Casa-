import type { Video } from "@/types/video";
type Props = { video: Video; onPlay: (video: Video) => void };
const categoryLabels: Record<string, string> = { terapia: "Masajes y Terapia", nutricion: "Nutrición", cuidador: "Para el Cuidador" };
export default function VideoCard({ video, onPlay }: Props) {
  return <article className="card video-card shadow-sm"><div className="video-thumb-wrap">
    {video.miniatura ? <img className="video-thumb" src={video.miniatura} alt={video.titulo} loading="lazy" /> : <div className="video-thumb d-flex align-items-center justify-content-center text-secondary"><i className="bi bi-play-circle display-2" aria-hidden="true" /></div>}
    <div className="video-play-overlay" aria-hidden="true"><i className="bi bi-play-circle-fill" /></div>
    {video.duracion && <span className="badge bg-dark position-absolute bottom-0 end-0 m-3">{video.duracion}</span>}
  </div><div className="card-body p-4 d-flex flex-column">
    <span className="badge bg-primary-subtle text-primary mb-2 px-3 py-2 rounded-pill align-self-start">{categoryLabels[video.categoria] || "Cuidados"}</span>
    <h2 className="card-title fw-bold h5 text-dark mb-2">{video.titulo}</h2><p className="card-text text-muted small flex-grow-1">{video.descripcion}</p>
    <button type="button" className="btn btn-primary w-100 rounded-3 fw-bold mt-2 py-2" onClick={() => onPlay(video)}><i className="bi bi-play-fill me-1" aria-hidden="true" />Ver video</button>
    {video.pagina && <a className="btn btn-link w-100 small text-decoration-none mt-1" href={video.pagina} target="_blank" rel="noopener noreferrer"><i className="bi bi-box-arrow-up-right me-1" aria-hidden="true" />Ver en {video.fuente || "la fuente original"}</a>}
  </div></article>;
}

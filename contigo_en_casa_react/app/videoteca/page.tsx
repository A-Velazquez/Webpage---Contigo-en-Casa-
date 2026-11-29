import type { Metadata } from "next";
import VideoLibrary from "@/components/videos/VideoLibrary";
export const metadata: Metadata = { title: "Videoteca de cuidados" };
export default function VideotecaPage() {
  return <>
    <header className="bg-primary-custom text-white py-5 text-center"><div className="container">
      <span className="badge bg-warning text-dark fs-6 px-3 py-2 rounded-pill mb-2 fw-bold">Acceso gratuito y libre</span>
      <h1 className="display-5 fw-bold mb-3">Videoteca de ejercicios y cuidados en casa</h1>
      <p className="lead max-w-700 mx-auto fs-5 text-white-50">Aprende técnicas de masaje, ejercicios de rehabilitación y consejos prácticos seleccionados para el cuidado en casa.</p>
      <p className="mb-0 mt-3"><span className="badge bg-primary-custom border border-light text-white-50 px-3 py-2 rounded-pill"><i className="bi bi-cloud-arrow-down me-1" aria-hidden="true" />Videos de Internet Archive, Pexels y Pixabay</span></p>
    </div></header>
    <section className="py-5 bg-light"><div className="container"><VideoLibrary /></div></section>
  </>;
}

import type { Metadata } from "next";
import Link from "next/link";
import HomeNotice from "@/components/home/HomeNotice";

export const metadata: Metadata = { title: "Inicio" };

const needs = [
  { icon: "bi-geo-alt-fill", color: "bg-primary-subtle text-primary", title: "La necesidad en Arandas", description: "Más de 3,200 personas viven con alguna discapacidad. Muchas enfrentan dificultades para trasladarse o costear atención médica." },
  { icon: "bi-house-heart-fill", color: "bg-success-subtle text-success", title: "Visitas domiciliarias", description: "Acercamos especialistas de nutrición, terapia física y psicología al hogar del paciente y de su cuidador." },
  { icon: "bi-laptop-fill", color: "bg-warning-subtle text-dark", title: "Acceso remoto digital", description: "Para quienes viven fuera del rango de visitas presenciales, ofrecemos materiales digitales de orientación y cuidados." },
];
const pillars = [
  { icon: "bi-activity", color: "text-primary", title: "Rehabilitación física", description: "Ejercicios de movilidad, fortalecimiento muscular y capacitación práctica al cuidador primario." },
  { icon: "bi-apple", color: "text-success", title: "Nutrición especializada", description: "Valoración nutricional continua y orientación sobre suplementación adecuada para cada paciente." },
  { icon: "bi-emoji-smile", color: "text-warning", title: "Salud mental y psicología", description: "Acompañamiento psicológico para reducir el estrés y la ansiedad en pacientes y cuidadores." },
];

export default function HomePage() {
  return <>
    <section className="hero-section">
      <div className="container-fluid p-0"><div className="row g-0">
        <div className="col-lg-8 hero-main d-flex align-items-center"><div className="hero-content p-4 p-md-5">
          <HomeNotice />
          <span className="badge bg-light text-primary fs-6 mb-2 px-3 py-2 rounded-pill">INADEJ · Arandas, Jalisco</span>
          <h1 className="display-4 fw-bold text-white mb-3">Atención médica e integral en el hogar</h1>
          <p className="lead text-white-50 mb-4 fs-4">Acercamos rehabilitación física, nutrición y apoyo psicológico a personas con discapacidad y adultos mayores con problemas de movilidad.</p>
          <Link href="/videoteca" className="btn btn-warning btn-lg fw-bold px-4 py-3 shadow"><i className="bi bi-play-btn-fill me-2" aria-hidden="true" />Ver videos de ejercicios y masajes</Link>
        </div></div>
        <aside className="col-lg-4 hero-sidebar d-flex flex-column justify-content-center p-4 p-md-5 text-white">
          <h2 className="fw-bold mb-3 display-6">¡Ayúdanos a ayudar!</h2>
          <p className="fs-5 mb-4">Tu donación contribuye a financiar consultas domiciliarias, suplementos alimenticios y apoyo emocional para quienes no pueden trasladarse.</p>
          <Link href="/donaciones" className="btn btn-light btn-lg w-100 fw-bold py-3 text-primary shadow-sm mb-3">Haz tu donación</Link>
          <small className="text-white-50 text-center">Conoce el trabajo de INADEJ y sus programas de atención.</small>
        </aside>
      </div></div>
    </section>
    <section className="py-5 bg-light"><div className="container py-4">
      <div className="text-center mb-5"><h2 className="fw-bold text-dark display-6">¿Por qué nace “Contigo en Casa”?</h2><p className="text-muted fs-5">Reducimos las barreras de transporte y acceso a servicios de salud.</p></div>
      <div className="row g-4 mb-5">{needs.map((item) => <div className="col-md-4" key={item.title}><article className="card home-card h-100 border-0 shadow-sm p-3 text-center rounded-4"><div className="card-body"><div className={`icon-circle mb-3 mx-auto ${item.color}`}><i className={`bi ${item.icon} fs-2`} aria-hidden="true" /></div><h3 className="fw-bold h4">{item.title}</h3><p className="text-muted mb-0">{item.description}</p></div></article></div>)}</div>
      <section className="bg-white rounded-4 shadow-sm p-4 p-md-5 border"><h2 className="fw-bold text-center mb-4">Nuestros tres pilares de atención</h2><div className="row g-4">{pillars.map((item) => <div className="col-md-4 d-flex align-items-start gap-3" key={item.title}><i className={`bi ${item.icon} ${item.color} fs-1`} aria-hidden="true" /><div><h3 className="fw-bold mb-1 fs-5">{item.title}</h3><p className="text-muted small mb-0">{item.description}</p></div></div>)}</div></section>
    </div></section>
  </>;
}

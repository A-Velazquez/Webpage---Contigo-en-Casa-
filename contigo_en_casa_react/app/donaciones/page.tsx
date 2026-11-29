import type { Metadata } from "next";
import Link from "next/link";
import DonationSelector from "@/components/donations/DonationSelector";
export const metadata: Metadata = { title: "Donaciones" };
const impacts = [
  { icon: "bi-apple", color: "bg-primary-subtle text-primary", title: "Nutrición y suplementos", description: "Valoraciones y orientación sobre suplementación para pacientes que requieren apoyo nutricional." },
  { icon: "bi-activity", color: "bg-success-subtle text-success", title: "Rehabilitación física domiciliaria", description: "Terapias físicas en casa y capacitación práctica para el cuidador primario." },
  { icon: "bi-emoji-smile", color: "bg-warning-subtle text-dark", title: "Apoyo psicológico", description: "Acompañamiento emocional para pacientes y familias." },
];
export default function DonacionesPage() {
  return <>
    <header className="bg-primary-custom text-white py-5 text-center"><div className="container"><span className="badge bg-warning text-dark fs-6 px-3 py-2 rounded-pill mb-2 fw-bold">Apoya el programa</span><h1 className="display-5 fw-bold mb-3">Tu ayuda llega a los hogares en Arandas</h1><p className="lead max-w-700 mx-auto fs-5 text-white-50">Conoce cómo puedes respaldar el trabajo de INADEJ para acercar salud, nutrición y movilidad a quienes más lo necesitan.</p></div></header>
    <section className="py-5 bg-light"><div className="container"><div className="row g-5 align-items-center">
      <div className="col-lg-6"><h2 className="fw-bold mb-4 text-dark">¿Cómo impacta tu donación?</h2><p className="text-muted fs-5 mb-4">Tu aportación puede contribuir a sostener el modelo de atención domiciliaria y los recursos de acompañamiento.</p>
        {impacts.map((item) => <div className="d-flex align-items-start gap-3 mb-4" key={item.title}><div className={`icon-circle flex-shrink-0 ${item.color}`}><i className={`bi ${item.icon} fs-3`} aria-hidden="true" /></div><div><h3 className="fw-bold mb-1 h5">{item.title}</h3><p className="text-muted small mb-0">{item.description}</p></div></div>)}
        <Link href="https://www.inadej.org.mx/" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary rounded-pill px-4">Conocer INADEJ <i className="bi bi-box-arrow-up-right ms-1" aria-hidden="true" /></Link>
      </div>
      <div className="col-lg-6"><DonationSelector /></div>
    </div></div></section>
  </>;
}

import type { Metadata } from "next";
import ConsultorioForm from "@/components/consultorio/ConsultorioForm";
export const metadata: Metadata = { title: "Consultorio virtual" };
export default function ConsultorioPage() {
  return <>
    <header className="bg-primary-custom text-white py-5 text-center"><div className="container"><span className="badge bg-warning text-dark fs-6 px-3 py-2 rounded-pill mb-2 fw-bold">Atención remota</span><h1 className="display-5 fw-bold mb-3">Consultorio virtual de IA</h1><p className="lead max-w-700 mx-auto fs-5 text-white-50">Resuelve dudas generales sobre movilidad, nutrición y bienestar emocional con orientación preliminar.</p></div></header>
    <section className="py-5 bg-light"><div className="container"><div className="row justify-content-center"><div className="col-lg-9 col-xl-8"><ConsultorioForm /></div></div></div></section>
  </>;
}

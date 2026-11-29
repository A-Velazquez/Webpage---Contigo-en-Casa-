import Link from "next/link";
export default function Footer() {
  return <footer className="bg-dark text-white py-4"><div className="container text-center text-md-start"><div className="row align-items-center">
    <div className="col-md-6 mb-3 mb-md-0"><h2 className="h5 fw-bold mb-1">INADEJ - Instituto Alteño para el Desarrollo de Jalisco</h2><p className="small text-white-50 mb-0">Programa Contigo en Casa · Arandas, Jalisco</p></div>
    <div className="col-md-6 text-md-end"><Link href="/" className="text-white me-3 text-decoration-none">Inicio</Link><Link href="/videoteca" className="text-white me-3 text-decoration-none">Videoteca</Link><Link href="/consultorio" className="text-white text-decoration-none">Consultorio</Link></div>
  </div></div></footer>;
}

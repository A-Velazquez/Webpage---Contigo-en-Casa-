import type { Metadata } from "next";
import AccountPanel from "@/components/account/AccountPanel";
export const metadata: Metadata = { title: "Cuenta" };
export default function CuentaPage() {
  return <>
    <header className="bg-primary-custom text-white py-5 text-center"><div className="container"><h1 className="display-6 fw-bold mb-2">Tu cuenta</h1><p className="lead mb-0 text-white-50">Crea una cuenta nueva o inicia sesión para acceder a tu perfil.</p></div></header>
    <section className="py-5 bg-light"><div className="container"><AccountPanel /></div></section>
  </>;
}

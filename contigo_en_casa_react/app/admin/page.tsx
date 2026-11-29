import type { Metadata } from "next";
import AdminPanel from "@/components/admin/AdminPanel";

export const metadata: Metadata = {
  title: "Administración",
  description: "Panel de administración de Contigo en Casa.",
};

export default function AdminPage() {
  return (
    <>
      <header className="bg-primary-custom text-white py-5 text-center">
        <div className="container">
          <h1 className="display-6 fw-bold mb-2">
            Administración
          </h1>

          <p className="lead mb-0 text-white-50">
            Gestión de avisos y cuentas de Contigo en Casa.
          </p>
        </div>
      </header>

      <section className="py-5 bg-light">
        <div className="container">
          <AdminPanel />
        </div>
      </section>
    </>
  );
}
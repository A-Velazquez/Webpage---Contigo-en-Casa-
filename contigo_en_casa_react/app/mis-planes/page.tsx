import type { Metadata } from "next";
import CarePlansPanel from "@/components/carePlans/CarePlansPanel";

export const metadata: Metadata = {
  title: "Mis planes de cuidado",
  description: "Organiza y administra tus planes de cuidado.",
};

export default function MisPlanesPage() {
  return (
    <>
      <header className="bg-primary-custom text-white py-5 text-center">
        <div className="container">
          <h1 className="display-6 fw-bold mb-2">
            Mis planes de cuidado
          </h1>

          <p className="lead mb-0 text-white-50">
            Organiza tus actividades y lleva un seguimiento de tus planes.
          </p>
        </div>
      </header>

      <section className="py-5 bg-light">
        <div className="container">
          <CarePlansPanel />
        </div>
      </section>
    </>
  );
}
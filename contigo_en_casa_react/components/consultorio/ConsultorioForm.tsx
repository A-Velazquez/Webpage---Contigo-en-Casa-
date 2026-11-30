"use client";

import { useState, type FormEvent } from "react";
import { apiRequest } from "@/lib/api/apiClient";
import type { ConsultationResponse } from "@/types/consultation";

type ConsultationCategory =
  | "rehabilitacion"
  | "nutricion"
  | "psicologia";

export default function ConsultorioForm() {
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] =
    useState<ConsultationCategory>("rehabilitacion");
  const [descripcion, setDescripcion] = useState("");

  const [loading, setLoading] = useState(false);
  const [respuesta, setRespuesta] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setRespuesta("");

    const cleanName = nombre.trim();
    const cleanDescription = descripcion.trim();

    if (cleanName.length < 2 || cleanName.length > 60) {
      setError("El nombre debe tener entre 2 y 60 caracteres.");
      return;
    }

    if (cleanDescription.length < 5 || cleanDescription.length > 1200) {
      setError("La descripción debe tener entre 5 y 1200 caracteres.");
      return;
    }

    setLoading(true);

    try {
      const data = await apiRequest<ConsultationResponse>(
        "/api/consultas",
        {
          method: "POST",
          body: JSON.stringify({
            nombre: cleanName,
            categoria,
            descripcion: cleanDescription,
          }),
        }
      );

      setRespuesta(
        data.respuestaIA ||
          "La consulta se procesó, pero no recibimos una respuesta."
      );
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Ocurrió un problema al procesar la consulta."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card border-0 shadow-sm p-4 p-md-5 rounded-4 bg-white">
      <div className="d-flex align-items-center gap-3 mb-4">
        <div className="icon-circle bg-primary-subtle text-primary">
          <i className="bi bi-robot fs-1" aria-hidden="true" />
        </div>

        <div>
          <h2 className="fw-bold h4 mb-1">
            Consultorio virtual con IA
          </h2>
          <p className="text-muted small mb-0">
            Comparte una duda general de salud, movilidad o cuidado
            para recibir orientación preliminar.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label
            htmlFor="patient-name"
            className="form-label fw-bold text-dark"
          >
            Nombre del paciente o cuidador:
          </label>

          <input
            id="patient-name"
            type="text"
            className="form-control form-control-lg border-2"
            value={nombre}
            onChange={(event) => setNombre(event.target.value)}
            placeholder="Ej. María López"
            autoComplete="name"
            minLength={2}
            maxLength={60}
            required
          />
        </div>

        <div className="mb-3">
          <label
            htmlFor="consultation-category"
            className="form-label fw-bold text-dark"
          >
            Área de consulta:
          </label>

          <select
            id="consultation-category"
            className="form-select form-select-lg border-2"
            value={categoria}
            onChange={(event) =>
              setCategoria(event.target.value as ConsultationCategory)
            }
          >
            <option value="rehabilitacion">
              Rehabilitación física y movilidad
            </option>
            <option value="nutricion">
              Nutrición y alimentación
            </option>
            <option value="psicologia">
              Salud emocional / cuidador
            </option>
          </select>
        </div>

        <div className="mb-4">
          <label
            htmlFor="consultation-description"
            className="form-label fw-bold text-dark"
          >
            Describe el problema o duda:
          </label>

          <textarea
            id="consultation-description"
            className="form-control border-2"
            rows={4}
            value={descripcion}
            onChange={(event) => setDescripcion(event.target.value)}
            placeholder="Describe brevemente la situación o la duda que tienes..."
            minLength={5}
            maxLength={1200}
            required
          />

          <div className="form-text text-end">
            {descripcion.length}/1200 caracteres
          </div>
        </div>

        <div className="alert alert-warning small" role="note">
          Esta herramienta ofrece orientación general y no sustituye
          una valoración, diagnóstico ni tratamiento por parte de un
          profesional de la salud. Ante una urgencia, busca atención
          médica inmediata.
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-inadej-blue btn-lg w-100 fw-bold py-3 shadow-sm rounded-pill"
          disabled={loading}
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              />
              Procesando consulta...
            </>
          ) : (
            <>
              <i className="bi bi-send-fill me-2" aria-hidden="true" />
              Enviar consulta a la IA
            </>
          )}
        </button>
      </form>

      {respuesta && (
        <section
          className="consultation-answer mt-4 p-4 rounded-4 bg-light border-start border-4 border-primary"
          aria-live="polite"
        >
          <h3 className="fw-bold text-primary h5 mb-2">
            <i
              className="bi bi-lightbulb-fill me-2"
              aria-hidden="true"
            />
            Orientación preliminar
          </h3>

          <p className="text-muted mb-0">{respuesta}</p>
        </section>
      )}
    </section>
  );
}

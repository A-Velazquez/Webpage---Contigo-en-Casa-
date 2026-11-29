
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

import { getCurrentUser } from "@/lib/auth/authService";

import {
  createCarePlan,
  deleteCarePlan,
  getCarePlans,
  updateCarePlan,
} from "@/lib/carePlans/carePlanService";

import type {
  CarePlan,
  CarePlanCategory,
  CarePlanInput,
  CarePlanStatus,
} from "@/types/carePlan";

type AlertState = {
  type: "success" | "warning" | "danger";
  message: string;
} | null;

const INITIAL_FORM: CarePlanInput = {
  titulo: "",
  descripcion: "",
  categoria: "terapia",
  frecuencia: "",
  estado: "activo",
};

const CATEGORY_LABELS: Record<CarePlanCategory, string> = {
  terapia: "Terapia",
  nutricion: "Nutrición",
  cuidador: "Cuidador",
};

const STATUS_LABELS: Record<CarePlanStatus, string> = {
  activo: "Activo",
  pausado: "Pausado",
  completado: "Completado",
};

const STATUS_COLORS: Record<CarePlanStatus, string> = {
  activo: "success",
  pausado: "warning",
  completado: "secondary",
};

export default function CarePlansPanel() {
  const [plans, setPlans] = useState<CarePlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [authenticated, setAuthenticated] = useState(false);
  const [accessError, setAccessError] = useState("");

  const [alert, setAlert] = useState<AlertState>(null);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState<CarePlanInput>({
    ...INITIAL_FORM,
  });

  // Verificar la sesión y cargar los planes.
  useEffect(() => {
    let mounted = true;

    async function initialize() {
      try {
        const session = await getCurrentUser();

        if (!session.user) {
          throw new Error("Debes iniciar sesión para consultar tus planes.");
        }

        if (mounted) {
          setAuthenticated(true);
        }

        const result = await getCarePlans();

        if (mounted) {
          setPlans(result.plans);
        }
      } catch (error) {
        if (mounted) {
          setAuthenticated(false);
          setAccessError(
            error instanceof Error
              ? error.message
              : "No fue posible cargar tus planes."
          );
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    initialize();

    return () => {
      mounted = false;
    };
  }, []);

  function resetForm() {
    setForm({ ...INITIAL_FORM });
    setEditingId(null);
    setShowForm(false);
  }

  function openCreateForm() {
    setAlert(null);
    setForm({ ...INITIAL_FORM });
    setEditingId(null);
    setShowForm(true);
  }

  function openEditForm(plan: CarePlan) {
    setAlert(null);

    setForm({
      titulo: plan.titulo,
      descripcion: plan.descripcion || "",
      categoria: plan.categoria,
      frecuencia: plan.frecuencia,
      estado: plan.estado,
    });

    setEditingId(plan._id);
    setShowForm(true);
  }

  function updateField<K extends keyof CarePlanInput>(
    field: K,
    value: CarePlanInput[K]
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  // Crear o actualizar un plan.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAlert(null);

    const data: CarePlanInput = {
      titulo: form.titulo.trim(),
      descripcion: form.descripcion.trim(),
      categoria: form.categoria,
      frecuencia: form.frecuencia.trim(),
      estado: form.estado,
    };

    if (data.titulo.length < 3 || data.titulo.length > 80) {
      setAlert({
        type: "warning",
        message: "El título debe tener entre 3 y 80 caracteres.",
      });
      return;
    }

    if (!data.frecuencia) {
      setAlert({
        type: "warning",
        message: "Debes indicar la frecuencia del plan.",
      });
      return;
    }

    if (data.descripcion.length > 500) {
      setAlert({
        type: "warning",
        message: "La descripción no puede superar 500 caracteres.",
      });
      return;
    }

    setSaving(true);

    try {
      if (editingId) {
        const result = await updateCarePlan(editingId, data);

        setPlans((current) =>
          current
            .map((plan) =>
              plan._id === editingId ? result.plan : plan
            )
            .sort(
              (a, b) =>
                new Date(b.updatedAt).getTime() -
                new Date(a.updatedAt).getTime()
            )
        );

        setAlert({
          type: "success",
          message: result.message || "Plan actualizado correctamente.",
        });
      } else {
        const result = await createCarePlan(data);

        setPlans((current) => [result.plan, ...current]);

        setAlert({
          type: "success",
          message: result.message || "Plan creado correctamente.",
        });
      }

      resetForm();
    } catch (error) {
      setAlert({
        type: "danger",
        message:
          error instanceof Error
            ? error.message
            : "No fue posible guardar el plan.",
      });
    } finally {
      setSaving(false);
    }
  }

  // Eliminar un plan.
  async function handleDelete(plan: CarePlan) {
    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar "${plan.titulo}"? Esta acción no se puede deshacer.`
    );

    if (!confirmed) return;

    setAlert(null);

    try {
      const result = await deleteCarePlan(plan._id);

      setPlans((current) =>
        current.filter((item) => item._id !== plan._id)
      );

      if (editingId === plan._id) {
        resetForm();
      }

      setAlert({
        type: "success",
        message: result.message || "Plan eliminado correctamente.",
      });
    } catch (error) {
      setAlert({
        type: "danger",
        message:
          error instanceof Error
            ? error.message
            : "No fue posible eliminar el plan.",
      });
    }
  }

  if (loading) {
    return (
      <div className="text-center py-5" role="status">
        <div className="spinner-border text-primary mb-3" aria-hidden="true" />
        <p className="text-muted mb-0">Cargando tus planes...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="card border-0 shadow-sm rounded-4 text-center p-4 p-md-5">
        <div className="mb-3">
          <i
            className="bi bi-lock-fill text-primary"
            style={{ fontSize: "3rem" }}
            aria-hidden="true"
          />
        </div>

        <h2 className="h4 fw-bold">Inicia sesión para continuar</h2>

        <p className="text-muted">
          Para consultar y administrar tus planes de cuidado necesitas
          acceder a tu cuenta.
        </p>

        {accessError && (
          <p className="small text-danger" role="alert">
            {accessError}
          </p>
        )}

        <Link
          href="/cuenta"
          className="btn btn-primary rounded-pill px-4 mx-auto"
        >
          Ir a mi cuenta
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="h3 fw-bold mb-1">Mis planes de cuidado</h2>
          <p className="text-muted mb-0">
            Organiza y da seguimiento a tus actividades de cuidado.
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            className="btn btn-primary rounded-pill px-4"
            onClick={openCreateForm}
          >
            <i className="bi bi-plus-lg me-2" aria-hidden="true" />
            Crear nuevo plan
          </button>
        )}
      </div>

      {alert && (
        <div className={`alert alert-${alert.type}`} role="alert">
          {alert.message}
        </div>
      )}

      {showForm && (
        <section className="card border-0 shadow-sm rounded-4 mb-5">
          <div className="card-body p-4">
            <h3 className="h5 fw-bold mb-4">
              {editingId ? "Editar plan" : "Crear nuevo plan"}
            </h3>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="plan-title" className="form-label fw-semibold">
                  Título del plan
                </label>

                <input
                  id="plan-title"
                  type="text"
                  className="form-control"
                  value={form.titulo}
                  onChange={(event) =>
                    updateField("titulo", event.target.value)
                  }
                  minLength={3}
                  maxLength={80}
                  placeholder="Ej. Rutina de movilidad"
                  required
                />
              </div>

              <div className="mb-3">
                <label
                  htmlFor="plan-description"
                  className="form-label fw-semibold"
                >
                  Descripción
                </label>

                <textarea
                  id="plan-description"
                  className="form-control"
                  rows={3}
                  maxLength={500}
                  value={form.descripcion}
                  onChange={(event) =>
                    updateField("descripcion", event.target.value)
                  }
                  placeholder="Describe brevemente las actividades..."
                />

                <div className="form-text text-end">
                  {form.descripcion.length}/500 caracteres
                </div>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label
                    htmlFor="plan-category"
                    className="form-label fw-semibold"
                  >
                    Categoría
                  </label>

                  <select
                    id="plan-category"
                    className="form-select"
                    value={form.categoria}
                    onChange={(event) =>
                      updateField(
                        "categoria",
                        event.target.value as CarePlanCategory
                      )
                    }
                  >
                    <option value="terapia">Terapia</option>
                    <option value="nutricion">Nutrición</option>
                    <option value="cuidador">Cuidador</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label
                    htmlFor="plan-frequency"
                    className="form-label fw-semibold"
                  >
                    Frecuencia
                  </label>

                  <input
                    id="plan-frequency"
                    type="text"
                    className="form-control"
                    value={form.frecuencia}
                    onChange={(event) =>
                      updateField("frecuencia", event.target.value)
                    }
                    maxLength={80}
                    placeholder="Ej. 3 veces por semana"
                    required
                  />
                </div>
              </div>

              <div className="mt-3 mb-4">
                <label
                  htmlFor="plan-status"
                  className="form-label fw-semibold"
                >
                  Estado
                </label>

                <select
                  id="plan-status"
                  className="form-select"
                  value={form.estado}
                  onChange={(event) =>
                    updateField(
                      "estado",
                      event.target.value as CarePlanStatus
                    )
                  }
                >
                  <option value="activo">Activo</option>
                  <option value="pausado">Pausado</option>
                  <option value="completado">Completado</option>
                </select>
              </div>

              <div className="d-flex flex-column flex-sm-row gap-2">
                <button
                  type="submit"
                  className="btn btn-primary rounded-pill px-4"
                  disabled={saving}
                >
                  {saving
                    ? "Guardando..."
                    : editingId
                      ? "Guardar cambios"
                      : "Crear plan"}
                </button>

                <button
                  type="button"
                  className="btn btn-outline-secondary rounded-pill px-4"
                  onClick={resetForm}
                  disabled={saving}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </section>
      )}

      {plans.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4 text-center p-4 p-md-5">
          <i
            className="bi bi-calendar2-check text-primary mb-3"
            style={{ fontSize: "3rem" }}
            aria-hidden="true"
          />

          <h3 className="h5 fw-bold">Todavía no tienes planes</h3>

          <p className="text-muted mb-3">
            Crea tu primer plan para comenzar a organizar tus actividades
            de cuidado.
          </p>

          {!showForm && (
            <button
              type="button"
              className="btn btn-primary rounded-pill px-4 mx-auto"
              onClick={openCreateForm}
            >
              Crear mi primer plan
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="h5 fw-bold mb-0">Tus planes</h3>
            <span className="badge bg-primary rounded-pill">
              {plans.length} {plans.length === 1 ? "plan" : "planes"}
            </span>
          </div>

          <div className="row row-cols-1 row-cols-md-2 g-4">
            {plans.map((plan) => (
              <div className="col" key={plan._id}>
                <article className="card h-100 border-0 shadow-sm rounded-4">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                      <span className="badge bg-primary-subtle text-primary">
                        {CATEGORY_LABELS[plan.categoria]}
                      </span>

                      <span
                        className={`badge bg-${STATUS_COLORS[plan.estado]}-subtle text-${STATUS_COLORS[plan.estado]}`}
                      >
                        {STATUS_LABELS[plan.estado]}
                      </span>
                    </div>

                    <h4 className="h5 fw-bold mb-2">
                      {plan.titulo}
                    </h4>

                    <p className="text-muted mb-3">
                      {plan.descripcion || "Sin descripción."}
                    </p>

                    <div className="small text-muted mb-4">
                      <i
                        className="bi bi-calendar-week me-2"
                        aria-hidden="true"
                      />
                      <strong>Frecuencia:</strong> {plan.frecuencia}
                    </div>

                    <div className="d-flex gap-2 mt-auto">
                      <button
                        type="button"
                        className="btn btn-outline-primary btn-sm rounded-pill px-3"
                        onClick={() => openEditForm(plan)}
                      >
                        <i
                          className="bi bi-pencil me-1"
                          aria-hidden="true"
                        />
                        Editar
                      </button>

                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm rounded-pill px-3"
                        onClick={() => handleDelete(plan)}
                      >
                        <i
                          className="bi bi-trash me-1"
                          aria-hidden="true"
                        />
                        Eliminar
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

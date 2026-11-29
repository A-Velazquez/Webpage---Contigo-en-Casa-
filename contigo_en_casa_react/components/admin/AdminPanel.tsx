
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";

import { getCurrentUser } from "@/lib/auth/authService";

import {
  createAdminNotice,
  deleteAdminNotice,
  getAdminNotices,
  getAdminUsers,
  updateAdminNotice,
  updateAdminUserStatus,
} from "@/lib/admin/adminService";

import type { AuthUser } from "@/types/auth";
import type {
  AdminNotice,
  AdminNoticeInput,
  AdminUser,
  NoticeCategory,
} from "@/types/admin";

type AdminSection = "notices" | "users";
type AccessState = "checking" | "allowed" | "denied";

type AlertState = {
  type: "success" | "warning" | "danger";
  message: string;
} | null;

const EMPTY_NOTICE: AdminNoticeInput = {
  titulo: "",
  mensaje: "",
  categoria: "general",
  activo: true,
};

const CATEGORY_LABELS: Record<NoticeCategory, string> = {
  general: "General",
  rehabilitacion: "Rehabilitación",
  nutricion: "Nutrición",
  bienestar: "Bienestar",
  actividades: "Actividades",
};

export default function AdminPanel() {
  const [access, setAccess] = useState<AccessState>("checking");
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [accessMessage, setAccessMessage] = useState("");

  const [section, setSection] = useState<AdminSection>("notices");

  const [notices, setNotices] = useState<AdminNotice[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [alert, setAlert] = useState<AlertState>(null);

  const [showNoticeForm, setShowNoticeForm] = useState(false);
  const [editingNoticeId, setEditingNoticeId] = useState<string | null>(null);
  const [noticeForm, setNoticeForm] =
    useState<AdminNoticeInput>({ ...EMPTY_NOTICE });

  // Verificar la sesión y el rol desde el servidor.
  useEffect(() => {
    let mounted = true;

    async function initialize() {
      try {
        const session = await getCurrentUser();

        if (!session.user || session.user.role !== "admin") {
          if (mounted) {
            setAccess("denied");
            setAccessMessage(
              "Tu cuenta no tiene permisos para acceder al panel administrativo."
            );
          }
          return;
        }

        if (!mounted) return;
        setCurrentUser(session.user);

        // Cargar avisos y usuarios después de confirmar el rol.
        const [noticeResult, userResult] = await Promise.all([
          getAdminNotices(),
          getAdminUsers(),
        ]);

        if (mounted) {
          setNotices(noticeResult.notices);
          setUsers(userResult.users);
          setAccess("allowed");
        }
      } catch (error) {
        if (mounted) {
          setAccess("denied");
          setAccessMessage(
            error instanceof Error
              ? error.message
              : "No fue posible verificar los permisos."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    initialize();

    return () => {
      mounted = false;
    };
  }, []);

  function resetNoticeForm() {
    setNoticeForm({ ...EMPTY_NOTICE });
    setEditingNoticeId(null);
    setShowNoticeForm(false);
  }

  function openCreateNotice() {
    setAlert(null);
    setNoticeForm({ ...EMPTY_NOTICE });
    setEditingNoticeId(null);
    setShowNoticeForm(true);
  }

  function openEditNotice(notice: AdminNotice) {
    setAlert(null);
    setNoticeForm({
      titulo: notice.titulo,
      mensaje: notice.mensaje,
      categoria: notice.categoria,
      activo: notice.activo,
    });
    setEditingNoticeId(notice._id);
    setShowNoticeForm(true);
  }

  // Crear o editar un aviso.
  async function handleNoticeSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAlert(null);

    const data: AdminNoticeInput = {
      titulo: noticeForm.titulo.trim(),
      mensaje: noticeForm.mensaje.trim(),
      categoria: noticeForm.categoria,
      activo: noticeForm.activo,
    };

    if (data.titulo.length < 3 || data.titulo.length > 100) {
      setAlert({
        type: "warning",
        message: "El título debe tener entre 3 y 100 caracteres.",
      });
      return;
    }

    if (data.mensaje.length < 5 || data.mensaje.length > 600) {
      setAlert({
        type: "warning",
        message: "El mensaje debe tener entre 5 y 600 caracteres.",
      });
      return;
    }

    setSaving(true);

    try {
      if (editingNoticeId) {
        const result = await updateAdminNotice(editingNoticeId, data);

        setNotices((current) =>
          current.map((notice) =>
            notice._id === editingNoticeId ? result.notice : notice
          )
        );

        setAlert({
          type: "success",
          message: result.message,
        });
      } else {
        const result = await createAdminNotice(data);

        setNotices((current) => [result.notice, ...current]);

        setAlert({
          type: "success",
          message: result.message,
        });
      }

      resetNoticeForm();
    } catch (error) {
      setAlert({
        type: "danger",
        message:
          error instanceof Error
            ? error.message
            : "No fue posible guardar el aviso.",
      });
    } finally {
      setSaving(false);
    }
  }

  // Publicar u ocultar un aviso sin eliminarlo.
  async function handleToggleNotice(notice: AdminNotice) {
    setAlert(null);

    try {
      const result = await updateAdminNotice(notice._id, {
        activo: !notice.activo,
      });

      setNotices((current) =>
        current.map((item) =>
          item._id === notice._id ? result.notice : item
        )
      );

      setAlert({
        type: "success",
        message: result.message,
      });
    } catch (error) {
      setAlert({
        type: "danger",
        message:
          error instanceof Error
            ? error.message
            : "No fue posible cambiar el estado del aviso.",
      });
    }
  }

  // Eliminar un aviso.
  async function handleDeleteNotice(notice: AdminNotice) {
    const confirmed = window.confirm(
      `¿Deseas eliminar el aviso "${notice.titulo}"? Esta acción no se puede deshacer.`
    );

    if (!confirmed) return;

    setAlert(null);

    try {
      const result = await deleteAdminNotice(notice._id);

      setNotices((current) =>
        current.filter((item) => item._id !== notice._id)
      );

      if (editingNoticeId === notice._id) {
        resetNoticeForm();
      }

      setAlert({
        type: "success",
        message: result.message,
      });
    } catch (error) {
      setAlert({
        type: "danger",
        message:
          error instanceof Error
            ? error.message
            : "No fue posible eliminar el aviso.",
      });
    }
  }

  // Activar o deshabilitar una cuenta.
  async function handleToggleUser(user: AdminUser) {
    const nextStatus =
      user.status === "active" ? "disabled" : "active";

    const actionLabel =
      nextStatus === "disabled" ? "deshabilitar" : "activar";

    const confirmed = window.confirm(
      `¿Estás seguro de que deseas ${actionLabel} la cuenta de ${user.nombre}?`
    );

    if (!confirmed) return;

    setAlert(null);

    try {
      const result = await updateAdminUserStatus(user.id, nextStatus);

      setUsers((current) =>
        current.map((item) =>
          item.id === user.id ? result.user : item
        )
      );

      setAlert({
        type: "success",
        message: result.message,
      });
    } catch (error) {
      setAlert({
        type: "danger",
        message:
          error instanceof Error
            ? error.message
            : "No fue posible modificar la cuenta.",
      });
    }
  }

  // Estado de carga.
  if (loading || access === "checking") {
    return (
      <div className="text-center py-5" role="status">
        <div
          className="spinner-border text-primary mb-3"
          aria-hidden="true"
        />
        <p className="text-muted mb-0">
          Verificando permisos administrativos...
        </p>
      </div>
    );
  }

  // Acceso denegado.
  if (access !== "allowed") {
    return (
      <div className="card border-0 shadow-sm rounded-4 text-center p-4 p-md-5">
        <i
          className="bi bi-shield-lock-fill text-danger mb-3"
          style={{ fontSize: "3rem" }}
          aria-hidden="true"
        />

        <h2 className="h4 fw-bold">Acceso restringido</h2>

        <p className="text-muted">
          {accessMessage}
        </p>

        <Link
          href="/"
          className="btn btn-primary rounded-pill px-4 mx-auto"
        >
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <h2 className="h3 fw-bold mb-1">
          Panel de administración
        </h2>

        <p className="text-muted mb-0">
          Bienvenido, {currentUser?.nombre}. Desde aquí puedes administrar
          los avisos públicos y las cuentas registradas.
        </p>
      </div>

      {alert && (
        <div className={`alert alert-${alert.type}`} role="alert">
          {alert.message}
        </div>
      )}

      {/* Navegación entre las dos secciones. */}
      <div
        className="nav nav-pills nav-fill gap-2 mb-4"
        role="tablist"
        aria-label="Secciones administrativas"
      >
        <button
          type="button"
          className={`nav-link fw-bold ${
            section === "notices" ? "active" : ""
          }`}
          onClick={() => {
            setSection("notices");
            setAlert(null);
          }}
          aria-pressed={section === "notices"}
        >
          <i className="bi bi-megaphone me-2" aria-hidden="true" />
          Avisos
        </button>

        <button
          type="button"
          className={`nav-link fw-bold ${
            section === "users" ? "active" : ""
          }`}
          onClick={() => {
            setSection("users");
            setAlert(null);
          }}
          aria-pressed={section === "users"}
        >
          <i className="bi bi-people me-2" aria-hidden="true" />
          Usuarios
        </button>
      </div>

      {/* =========================================
          SECCIÓN DE AVISOS
      ========================================= */}
      {section === "notices" && (
        <section>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
            <div>
              <h3 className="h5 fw-bold mb-1">
                Gestión de avisos
              </h3>
              <p className="text-muted small mb-0">
                Los avisos activos pueden aparecer en la página principal.
              </p>
            </div>

            {!showNoticeForm && (
              <button
                type="button"
                className="btn btn-primary rounded-pill px-4"
                onClick={openCreateNotice}
              >
                <i className="bi bi-plus-lg me-2" aria-hidden="true" />
                Nuevo aviso
              </button>
            )}
          </div>

          {showNoticeForm && (
            <div className="card border-0 shadow-sm rounded-4 mb-4">
              <div className="card-body p-4">
                <h4 className="h5 fw-bold mb-4">
                  {editingNoticeId ? "Editar aviso" : "Crear aviso"}
                </h4>

                <form onSubmit={handleNoticeSubmit}>
                  <div className="mb-3">
                    <label
                      htmlFor="notice-title"
                      className="form-label fw-semibold"
                    >
                      Título
                    </label>

                    <input
                      id="notice-title"
                      type="text"
                      className="form-control"
                      value={noticeForm.titulo}
                      onChange={(event) =>
                        setNoticeForm((current) => ({
                          ...current,
                          titulo: event.target.value,
                        }))
                      }
                      minLength={3}
                      maxLength={100}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="notice-message"
                      className="form-label fw-semibold"
                    >
                      Mensaje
                    </label>

                    <textarea
                      id="notice-message"
                      className="form-control"
                      rows={4}
                      value={noticeForm.mensaje}
                      onChange={(event) =>
                        setNoticeForm((current) => ({
                          ...current,
                          mensaje: event.target.value,
                        }))
                      }
                      minLength={5}
                      maxLength={600}
                      required
                    />

                    <div className="form-text text-end">
                      {noticeForm.mensaje.length}/600 caracteres
                    </div>
                  </div>

                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <label
                        htmlFor="notice-category"
                        className="form-label fw-semibold"
                      >
                        Categoría
                      </label>

                      <select
                        id="notice-category"
                        className="form-select"
                        value={noticeForm.categoria}
                        onChange={(event) =>
                          setNoticeForm((current) => ({
                            ...current,
                            categoria: event.target.value as NoticeCategory,
                          }))
                        }
                      >
                        <option value="general">General</option>
                        <option value="rehabilitacion">
                          Rehabilitación
                        </option>
                        <option value="nutricion">Nutrición</option>
                        <option value="bienestar">Bienestar</option>
                        <option value="actividades">Actividades</option>
                      </select>
                    </div>

                    <div className="col-md-6 d-flex align-items-end">
                      <div className="form-check mb-2">
                        <input
                          id="notice-active"
                          type="checkbox"
                          className="form-check-input"
                          checked={noticeForm.activo}
                          onChange={(event) =>
                            setNoticeForm((current) => ({
                              ...current,
                              activo: event.target.checked,
                            }))
                          }
                        />

                        <label
                          htmlFor="notice-active"
                          className="form-check-label fw-semibold"
                        >
                          Aviso publicado
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex flex-column flex-sm-row gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary rounded-pill px-4"
                      disabled={saving}
                    >
                      {saving
                        ? "Guardando..."
                        : editingNoticeId
                          ? "Guardar cambios"
                          : "Publicar aviso"}
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-secondary rounded-pill px-4"
                      onClick={resetNoticeForm}
                      disabled={saving}
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {notices.length === 0 ? (
            <div className="card border-0 shadow-sm rounded-4 text-center p-4">
              <i
                className="bi bi-megaphone text-primary mb-3"
                style={{ fontSize: "2.5rem" }}
                aria-hidden="true"
              />

              <h4 className="h5 fw-bold">No hay avisos todavía</h4>
              <p className="text-muted mb-0">
                Puedes crear el primer aviso para la página principal.
              </p>
            </div>
          ) : (
            <div className="row row-cols-1 row-cols-lg-2 g-3">
              {notices.map((notice) => (
                <div className="col" key={notice._id}>
                  <article className="card h-100 border-0 shadow-sm rounded-4">
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                        <span className="badge bg-primary-subtle text-primary">
                          {CATEGORY_LABELS[notice.categoria]}
                        </span>

                        <span
                          className={`badge ${
                            notice.activo
                              ? "bg-success-subtle text-success"
                              : "bg-secondary-subtle text-secondary"
                          }`}
                        >
                          {notice.activo ? "Publicado" : "Oculto"}
                        </span>
                      </div>

                      <h4 className="h5 fw-bold">
                        {notice.titulo}
                      </h4>

                      <p className="text-muted mb-3">
                        {notice.mensaje}
                      </p>

                      <div className="small text-muted mb-3">
                        Modificado:{" "}
                        {new Date(notice.updatedAt).toLocaleDateString(
                          "es-MX"
                        )}
                      </div>

                      <div className="d-flex flex-wrap gap-2">
                        <button
                          type="button"
                          className="btn btn-outline-primary btn-sm rounded-pill px-3"
                          onClick={() => openEditNotice(notice)}
                        >
                          <i
                            className="bi bi-pencil me-1"
                            aria-hidden="true"
                          />
                          Editar
                        </button>

                        <button
                          type="button"
                          className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                          onClick={() => handleToggleNotice(notice)}
                        >
                          {notice.activo ? "Ocultar" : "Publicar"}
                        </button>

                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm rounded-pill px-3"
                          onClick={() => handleDeleteNotice(notice)}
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
          )}
        </section>
      )}

      {/* =========================================
          SECCIÓN DE USUARIOS
      ========================================= */}
      {section === "users" && (
        <section>
          <div className="mb-4">
            <h3 className="h5 fw-bold mb-1">
              Gestión de usuarios
            </h3>

            <p className="text-muted small mb-0">
              Consulta las cuentas y administra su acceso a la plataforma.
            </p>
          </div>

          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-0">
              {users.length === 0 ? (
                <p className="text-muted text-center py-5 mb-0">
                  No hay usuarios registrados.
                </p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th className="ps-4">Usuario</th>
                        <th>Rol</th>
                        <th>Estado</th>
                        <th>Registro</th>
                        <th className="pe-4">Acción</th>
                      </tr>
                    </thead>

                    <tbody>
                      {users.map((user) => {
                        const isCurrentUser =
                          user.id === currentUser?.id;

                        return (
                          <tr key={user.id}>
                            <td className="ps-4">
                              <div className="fw-semibold">
                                {user.nombre}
                                {isCurrentUser && (
                                  <span className="text-muted small ms-2">
                                    (Tú)
                                  </span>
                                )}
                              </div>

                              <div className="small text-muted">
                                {user.email}
                              </div>
                            </td>

                            <td>
                              <span
                                className={`badge ${
                                  user.role === "admin"
                                    ? "bg-primary-subtle text-primary"
                                    : "bg-secondary-subtle text-secondary"
                                }`}
                              >
                                {user.role === "admin"
                                  ? "Administrador"
                                  : "Usuario"}
                              </span>
                            </td>

                            <td>
                              <span
                                className={`badge ${
                                  user.status === "active"
                                    ? "bg-success-subtle text-success"
                                    : "bg-danger-subtle text-danger"
                                }`}
                              >
                                {user.status === "active"
                                  ? "Activo"
                                  : "Deshabilitado"}
                              </span>
                            </td>

                            <td className="small text-muted">
                              {new Date(user.createdAt).toLocaleDateString(
                                "es-MX"
                              )}
                            </td>

                            <td className="pe-4">
                              {isCurrentUser ? (
                                <span className="small text-muted">
                                  Tu cuenta
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  className={`btn btn-sm rounded-pill ${
                                    user.status === "active"
                                      ? "btn-outline-danger"
                                      : "btn-outline-success"
                                  }`}
                                  onClick={() =>
                                    handleToggleUser(user)
                                  }
                                >
                                  {user.status === "active"
                                    ? "Deshabilitar"
                                    : "Activar"}
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <p className="small text-muted mt-3">
            Por seguridad, el panel no permite modificar roles ni consultar
            planes privados de los usuarios.
          </p>
        </section>
      )}
    </div>
  );
}

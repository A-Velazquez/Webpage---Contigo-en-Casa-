
"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  changeCurrentPassword,
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
  updateCurrentUser,
} from "@/lib/auth/authService";
import type { AuthUser } from "@/types/auth";

type Tab = "login" | "register";
type AccountSection = "overview" | "profile" | "password";

type AlertState = {
  type: "success" | "warning" | "danger";
  message: string;
} | null;

export default function AccountPanel() {
  const [activeTab, setActiveTab] = useState<Tab>("login");
  const [section, setSection] = useState<AccountSection>("overview");

  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  const [alert, setAlert] = useState<AlertState>(null);
  const [loading, setLoading] = useState(false);

  // Campos de inicio de sesión
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Campos de registro
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");

  // Campos de edición del perfil
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");

  // Campos para cambiar contraseña
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Comprobar si existe una sesión al abrir la página.
  useEffect(() => {
    let isMounted = true;

    getCurrentUser()
      .then((result) => {
        if (isMounted) {
          setUser(result.user ?? null);
        }
      })
      .catch(() => {
        if (isMounted) {
          setUser(null);
        }
      })
      .finally(() => {
        if (isMounted) {
          setReady(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Crear una cuenta.
  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAlert(null);

    if (
      !registerName.trim() ||
      !registerEmail.trim() ||
      !registerPassword
    ) {
      setAlert({
        type: "warning",
        message: "Por favor completa todos los campos.",
      });
      return;
    }

    if (registerPassword.length < 6) {
      setAlert({
        type: "warning",
        message: "La contraseña debe tener al menos 6 caracteres.",
      });
      return;
    }

    setLoading(true);

    try {
      const result = await registerUser({
        nombre: registerName.trim(),
        email: registerEmail.trim(),
        password: registerPassword,
      });

      setAlert({
        type: "success",
        message:
          result.message || "Cuenta creada. Ahora puedes iniciar sesión.",
      });

      setLoginEmail(registerEmail.trim());
      setLoginPassword("");
      setRegisterName("");
      setRegisterEmail("");
      setRegisterPassword("");
      setActiveTab("login");
    } catch (reason) {
      setAlert({
        type: "danger",
        message:
          reason instanceof Error
            ? reason.message
            : "No fue posible crear la cuenta.",
      });
    } finally {
      setLoading(false);
    }
  }

  // Iniciar sesión.
  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAlert(null);

    if (!loginEmail.trim() || !loginPassword) {
      setAlert({
        type: "warning",
        message: "Ingresa tu correo y contraseña.",
      });
      return;
    }

    setLoading(true);

    try {
      const result = await loginUser({
        email: loginEmail.trim(),
        password: loginPassword,
      });

      setUser(result.user ?? null);
      setSection("overview");
      window.dispatchEvent(new Event("cec-auth-changed"));
      setLoginPassword("");

      setAlert({
        type: "success",
        message: result.message || "Inicio de sesión exitoso.",
      });
    } catch (reason) {
      setAlert({
        type: "danger",
        message:
          reason instanceof Error
            ? reason.message
            : "No fue posible iniciar sesión.",
      });
    } finally {
      setLoading(false);
    }
  }

  // Cerrar sesión.
  async function handleLogout() {
    setLoading(true);
    setAlert(null);

    try {
      await logoutUser();
      window.dispatchEvent(new Event("cec-auth-changed"));

      setUser(null);
      setSection("overview");
      setActiveTab("login");

      setAlert({
        type: "success",
        message: "Has cerrado sesión correctamente.",
      });
    } catch (reason) {
      setAlert({
        type: "danger",
        message:
          reason instanceof Error
            ? reason.message
            : "No fue posible cerrar la sesión.",
      });
    } finally {
      setLoading(false);
    }
  }

  // Abrir el formulario de edición con los datos actuales.
  function openProfileEditor() {
    if (!user) return;

    setProfileName(user.nombre);
    setProfileEmail(user.email);
    setAlert(null);
    setSection("profile");
  }

  // Actualizar nombre y correo.
  async function handleProfileUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAlert(null);

    if (!profileName.trim() || !profileEmail.trim()) {
      setAlert({
        type: "warning",
        message: "El nombre y el correo son obligatorios.",
      });
      return;
    }

    setLoading(true);

    try {
      const result = await updateCurrentUser({
        nombre: profileName.trim(),
        email: profileEmail.trim(),
      });

      if (result.user) {
        setUser(result.user);
      }

      setSection("overview");
      setAlert({
        type: "success",
        message: result.message || "Datos actualizados correctamente.",
      });
    } catch (reason) {
      setAlert({
        type: "danger",
        message:
          reason instanceof Error
            ? reason.message
            : "No fue posible actualizar los datos.",
      });
    } finally {
      setLoading(false);
    }
  }

  // Cambiar contraseña.
  async function handlePasswordUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAlert(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setAlert({
        type: "warning",
        message: "Completa todos los campos.",
      });
      return;
    }

    if (newPassword.length < 6) {
      setAlert({
        type: "warning",
        message: "La nueva contraseña debe tener al menos 6 caracteres.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setAlert({
        type: "warning",
        message: "Las nuevas contraseñas no coinciden.",
      });
      return;
    }

    setLoading(true);

    try {
      const result = await changeCurrentPassword({
        currentPassword,
        newPassword,
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setSection("overview");
      setAlert({
        type: "success",
        message: result.message || "Contraseña actualizada correctamente.",
      });
    } catch (reason) {
      setAlert({
        type: "danger",
        message:
          reason instanceof Error
            ? reason.message
            : "No fue posible cambiar la contraseña.",
      });
    } finally {
      setLoading(false);
    }
  }

  if (!ready) {
    return (
      <div className="text-center py-5" role="status">
        Cargando información de la cuenta...
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <section className="card auth-panel border-0 shadow-sm rounded-4 mx-auto">
          <div className="card-body p-4 p-md-5">

            {alert && (
              <div className={`alert alert-${alert.type}`} role="alert">
                {alert.message}
              </div>
            )}

            {user ? (
              <>
                {section === "overview" && (
                  <div className="text-center">
                    <div className="icon-circle bg-success-subtle text-success mx-auto mb-3">
                      <i
                        className="bi bi-person-check-fill fs-2"
                        aria-hidden="true"
                      />
                    </div>

                    <h2 className="h4 fw-bold mb-2">
                      Mi cuenta
                    </h2>

                    <p className="text-muted mb-1">
                      Hola,{" "}
                      <span className="fw-semibold text-dark">
                        {user.nombre}
                      </span>
                    </p>

                    <p className="text-muted small mb-1">
                      {user.email}
                    </p>

                    <p className="text-muted small mb-4">
                      {user.role === "admin"
                        ? "Administrador"
                        : "Usuario"}
                    </p>

                    <div className="d-grid gap-2">
                      <button
                        type="button"
                        className="btn btn-primary rounded-pill"
                        onClick={openProfileEditor}
                      >
                        <i
                          className="bi bi-pencil-square me-2"
                          aria-hidden="true"
                        />
                        Editar mis datos
                      </button>

                      <button
                        type="button"
                        className="btn btn-outline-primary rounded-pill"
                        onClick={() => {
                          setAlert(null);
                          setSection("password");
                        }}
                      >
                        <i
                          className="bi bi-lock me-2"
                          aria-hidden="true"
                        />
                        Cambiar contraseña
                      </button>

                      <button
                        type="button"
                        className="btn btn-outline-danger rounded-pill mt-2"
                        onClick={handleLogout}
                        disabled={loading}
                      >
                        <i
                          className="bi bi-box-arrow-right me-2"
                          aria-hidden="true"
                        />
                        {loading ? "Cerrando sesión..." : "Cerrar sesión"}
                      </button>
                    </div>
                  </div>
                )}

                {section === "profile" && (
                  <div>
                    <h2 className="h4 fw-bold mb-4">
                      Editar mis datos
                    </h2>

                    <form onSubmit={handleProfileUpdate}>
                      <div className="mb-3">
                        <label
                          htmlFor="profile-name"
                          className="form-label fw-semibold"
                        >
                          Nombre
                        </label>

                        <input
                          id="profile-name"
                          type="text"
                          className="form-control form-control-lg"
                          value={profileName}
                          onChange={(event) =>
                            setProfileName(event.target.value)
                          }
                          minLength={2}
                          maxLength={40}
                          autoComplete="name"
                          required
                        />
                      </div>

                      <div className="mb-4">
                        <label
                          htmlFor="profile-email"
                          className="form-label fw-semibold"
                        >
                          Correo electrónico
                        </label>

                        <input
                          id="profile-email"
                          type="email"
                          className="form-control form-control-lg"
                          value={profileEmail}
                          onChange={(event) =>
                            setProfileEmail(event.target.value)
                          }
                          maxLength={254}
                          autoComplete="email"
                          required
                        />
                      </div>

                      <div className="d-grid gap-2">
                        <button
                          type="submit"
                          className="btn btn-primary btn-lg rounded-pill"
                          disabled={loading}
                        >
                          {loading ? "Guardando..." : "Guardar cambios"}
                        </button>

                        <button
                          type="button"
                          className="btn btn-outline-secondary rounded-pill"
                          onClick={() => {
                            setSection("overview");
                            setAlert(null);
                          }}
                          disabled={loading}
                        >
                          Cancelar
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {section === "password" && (
                  <div>
                    <h2 className="h4 fw-bold mb-4">
                      Cambiar contraseña
                    </h2>

                    <form onSubmit={handlePasswordUpdate}>
                      <div className="mb-3">
                        <label
                          htmlFor="current-password"
                          className="form-label fw-semibold"
                        >
                          Contraseña actual
                        </label>

                        <input
                          id="current-password"
                          type="password"
                          className="form-control form-control-lg"
                          value={currentPassword}
                          onChange={(event) =>
                            setCurrentPassword(event.target.value)
                          }
                          autoComplete="current-password"
                          required
                        />
                      </div>

                      <div className="mb-3">
                        <label
                          htmlFor="new-password"
                          className="form-label fw-semibold"
                        >
                          Nueva contraseña
                        </label>

                        <input
                          id="new-password"
                          type="password"
                          className="form-control form-control-lg"
                          value={newPassword}
                          onChange={(event) =>
                            setNewPassword(event.target.value)
                          }
                          minLength={6}
                          autoComplete="new-password"
                          required
                        />
                        <div className="form-text">
                          Mínimo 6 caracteres.
                        </div>
                      </div>

                      <div className="mb-4">
                        <label
                          htmlFor="confirm-password"
                          className="form-label fw-semibold"
                        >
                          Confirmar nueva contraseña
                        </label>

                        <input
                          id="confirm-password"
                          type="password"
                          className="form-control form-control-lg"
                          value={confirmPassword}
                          onChange={(event) =>
                            setConfirmPassword(event.target.value)
                          }
                          minLength={6}
                          autoComplete="new-password"
                          required
                        />
                      </div>

                      <div className="d-grid gap-2">
                        <button
                          type="submit"
                          className="btn btn-primary btn-lg rounded-pill"
                          disabled={loading}
                        >
                          {loading ? "Actualizando..." : "Cambiar contraseña"}
                        </button>

                        <button
                          type="button"
                          className="btn btn-outline-secondary rounded-pill"
                          onClick={() => {
                            setSection("overview");
                            setAlert(null);
                          }}
                          disabled={loading}
                        >
                          Cancelar
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </>
            ) : (
              <>
                <div
                  className="nav nav-pills nav-fill mb-4 gap-2"
                  role="tablist"
                  aria-label="Opciones de cuenta"
                >
                  <button
                    type="button"
                    className={`nav-link fw-bold ${
                      activeTab === "login" ? "active" : ""
                    }`}
                    onClick={() => {
                      setActiveTab("login");
                      setAlert(null);
                    }}
                    aria-pressed={activeTab === "login"}
                  >
                    Iniciar sesión
                  </button>

                  <button
                    type="button"
                    className={`nav-link fw-bold ${
                      activeTab === "register" ? "active" : ""
                    }`}
                    onClick={() => {
                      setActiveTab("register");
                      setAlert(null);
                    }}
                    aria-pressed={activeTab === "register"}
                  >
                    Crear cuenta
                  </button>
                </div>

                {activeTab === "login" ? (
                  <form onSubmit={handleLogin}>
                    <div className="mb-3">
                      <label
                        htmlFor="login-email"
                        className="form-label fw-semibold"
                      >
                        Correo electrónico
                      </label>

                      <input
                        id="login-email"
                        type="email"
                        className="form-control form-control-lg"
                        value={loginEmail}
                        onChange={(event) =>
                          setLoginEmail(event.target.value)
                        }
                        maxLength={254}
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="login-password"
                        className="form-label fw-semibold"
                      >
                        Contraseña
                      </label>

                      <input
                        id="login-password"
                        type="password"
                        className="form-control form-control-lg"
                        value={loginPassword}
                        onChange={(event) =>
                          setLoginPassword(event.target.value)
                        }
                        autoComplete="current-password"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg w-100 rounded-pill fw-bold"
                      disabled={loading}
                    >
                      {loading ? "Iniciando sesión..." : "Entrar"}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleRegister}>
                    <div className="mb-3">
                      <label
                        htmlFor="register-name"
                        className="form-label fw-semibold"
                      >
                        Nombre
                      </label>

                      <input
                        id="register-name"
                        type="text"
                        className="form-control form-control-lg"
                        value={registerName}
                        onChange={(event) =>
                          setRegisterName(event.target.value)
                        }
                        autoComplete="name"
                        minLength={2}
                        maxLength={40}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label
                        htmlFor="register-email"
                        className="form-label fw-semibold"
                      >
                        Correo electrónico
                      </label>

                      <input
                        id="register-email"
                        type="email"
                        className="form-control form-control-lg"
                        value={registerEmail}
                        onChange={(event) =>
                          setRegisterEmail(event.target.value)
                        }
                        maxLength={254}
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="register-password"
                        className="form-label fw-semibold"
                      >
                        Contraseña
                      </label>

                      <input
                        id="register-password"
                        type="password"
                        className="form-control form-control-lg"
                        value={registerPassword}
                        onChange={(event) =>
                          setRegisterPassword(event.target.value)
                        }
                        minLength={6}
                        autoComplete="new-password"
                        required
                      />

                      <div className="form-text">
                        Mínimo 6 caracteres.
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg w-100 rounded-pill fw-bold"
                      disabled={loading}
                    >
                      {loading ? "Creando cuenta..." : "Crear cuenta"}
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

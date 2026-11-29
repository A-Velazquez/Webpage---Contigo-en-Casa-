"use client";
import { useEffect, useState, type FormEvent } from "react";
import { loginUser, registerUser } from "@/lib/auth/authService";
import { clearStoredUser, getStoredUser, saveStoredUser } from "@/lib/auth/sessionStorage";
import type { AuthUser } from "@/types/auth";
type Tab = "login" | "register";
type AlertState = { type: "success" | "warning" | "danger"; message: string } | null;
export default function AccountPanel() {
  const [activeTab, setActiveTab] = useState<Tab>("login"); const [user, setUser] = useState<AuthUser | null>(null); const [ready, setReady] = useState(false);
  const [alert, setAlert] = useState<AlertState>(null); const [loginEmail, setLoginEmail] = useState(""); const [loginPassword, setLoginPassword] = useState("");
  const [registerName, setRegisterName] = useState(""); const [registerEmail, setRegisterEmail] = useState(""); const [registerPassword, setRegisterPassword] = useState(""); const [loading, setLoading] = useState(false);
  useEffect(() => { setUser(getStoredUser()); setReady(true); }, []);
  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setAlert(null);
    if (!registerName.trim() || !registerEmail.trim() || !registerPassword) { setAlert({ type: "warning", message: "Por favor completa todos los campos." }); return; }
    if (registerPassword.length < 6) { setAlert({ type: "warning", message: "La contraseña debe tener al menos 6 caracteres." }); return; }
    setLoading(true);
    try { const result = await registerUser({ nombre: registerName.trim(), email: registerEmail.trim(), password: registerPassword }); setAlert({ type: "success", message: result.message || "Cuenta creada. Ahora puedes iniciar sesión." }); setLoginEmail(registerEmail.trim()); setLoginPassword(""); setRegisterName(""); setRegisterEmail(""); setRegisterPassword(""); setActiveTab("login"); }
    catch (reason) { setAlert({ type: "danger", message: reason instanceof Error ? reason.message : "No fue posible crear la cuenta." }); }
    finally { setLoading(false); }
  }
  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setAlert(null);
    if (!loginEmail.trim() || !loginPassword) { setAlert({ type: "warning", message: "Ingresa tu correo y contraseña." }); return; }
    setLoading(true);
    try { const result = await loginUser({ email: loginEmail.trim(), password: loginPassword }); if (result.user) { saveStoredUser(result.user); setUser(result.user); setLoginPassword(""); } setAlert({ type: "success", message: result.message || "Inicio de sesión exitoso." }); }
    catch (reason) { setAlert({ type: "danger", message: reason instanceof Error ? reason.message : "No fue posible iniciar sesión." }); }
    finally { setLoading(false); }
  }
  function handleLogout() { clearStoredUser(); setUser(null); setAlert(null); setActiveTab("login"); }
  if (!ready) return <div className="text-center py-5" role="status">Cargando información de la cuenta...</div>;
  return <div className="row justify-content-center"><div className="col-md-8 col-lg-6"><section className="card auth-panel border-0 shadow-sm rounded-4 mx-auto"><div className="card-body p-4 p-md-5">
    {user ? <div className="text-center"><div className="icon-circle bg-success-subtle text-success mx-auto mb-3"><i className="bi bi-person-check-fill fs-2" aria-hidden="true" /></div><h2 className="h4 fw-bold mb-2">Sesión iniciada</h2><p className="text-muted mb-1">Hola, <span className="fw-semibold text-dark">{user.nombre}</span></p><p className="text-muted small mb-4">{user.email}</p><button type="button" className="btn btn-outline-danger rounded-pill px-4" onClick={handleLogout}><i className="bi bi-box-arrow-right me-1" aria-hidden="true" />Cerrar sesión</button></div> : <>
      <div className="nav nav-pills nav-fill mb-4 gap-2" role="tablist" aria-label="Opciones de cuenta"><button type="button" className={`nav-link fw-bold${activeTab === "login" ? " active" : ""}`} onClick={() => { setActiveTab("login"); setAlert(null); }} aria-pressed={activeTab === "login"}>Iniciar sesión</button><button type="button" className={`nav-link fw-bold${activeTab === "register" ? " active" : ""}`} onClick={() => { setActiveTab("register"); setAlert(null); }} aria-pressed={activeTab === "register"}>Crear cuenta</button></div>
      {alert && <div className={`alert alert-${alert.type}`} role="alert">{alert.message}</div>}
      {activeTab === "login" ? <form onSubmit={handleLogin}><div className="mb-3"><label htmlFor="login-email" className="form-label fw-semibold">Correo electrónico</label><input id="login-email" type="email" className="form-control form-control-lg" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} autoComplete="email" required /></div><div className="mb-4"><label htmlFor="login-password" className="form-label fw-semibold">Contraseña</label><input id="login-password" type="password" className="form-control form-control-lg" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} autoComplete="current-password" required /></div><button type="submit" className="btn btn-primary btn-lg w-100 rounded-pill fw-bold" disabled={loading}>{loading ? "Iniciando sesión..." : "Entrar"}</button></form>
      : <form onSubmit={handleRegister}><div className="mb-3"><label htmlFor="register-name" className="form-label fw-semibold">Nombre</label><input id="register-name" type="text" className="form-control form-control-lg" value={registerName} onChange={(e) => setRegisterName(e.target.value)} autoComplete="name" required /></div><div className="mb-3"><label htmlFor="register-email" className="form-label fw-semibold">Correo electrónico</label><input id="register-email" type="email" className="form-control form-control-lg" value={registerEmail} onChange={(e) => setRegisterEmail(e.target.value)} autoComplete="email" required /></div><div className="mb-4"><label htmlFor="register-password" className="form-label fw-semibold">Contraseña</label><input id="register-password" type="password" className="form-control form-control-lg" value={registerPassword} onChange={(e) => setRegisterPassword(e.target.value)} minLength={6} autoComplete="new-password" required /><div className="form-text">Mínimo 6 caracteres.</div></div><button type="submit" className="btn btn-primary btn-lg w-100 rounded-pill fw-bold" disabled={loading}>{loading ? "Creando cuenta..." : "Crear cuenta"}</button></form>}
    </>}
  </div></section></div></div>;
}

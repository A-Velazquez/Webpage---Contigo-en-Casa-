"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { getCurrentUser } from "@/lib/auth/authService";
import type { AuthUser } from "@/types/auth";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/videoteca", label: "Videoteca de Cuidados" },
  { href: "/consultorio", label: "Consultorio Virtual" },
  { href: "/mis-planes", label: "Mis planes" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [expanded, setExpanded] = useState(false);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  // Consultar el usuario en el servidor.
  // También escuchamos cambios de sesión para actualizar el menú después de iniciar o cerrar sesión.
  useEffect(() => {
    let mounted = true;

    async function refreshUser() {
      try {
        const result = await getCurrentUser();

        if (mounted) {
          setCurrentUser(result.user ?? null);
        }
      } catch {
        if (mounted) {
          setCurrentUser(null);
        }
      }
    }

    function handleAuthChange() {
      refreshUser();
    }

    refreshUser();

    window.addEventListener("cec-auth-changed", handleAuthChange);

    return () => {
      mounted = false;
      window.removeEventListener("cec-auth-changed", handleAuthChange);
    };
  }, [pathname]);

  return (
    <nav className="navbar navbar-expand-lg sticky-top navbar-dark bg-primary-custom shadow-sm">
      <div className="container">
        <Link
          className="navbar-brand fw-bold fs-3 d-flex align-items-center gap-2"
          href="/"
          onClick={() => setExpanded(false)}
        >
          <i
            className="bi bi-heart-pulse-fill text-warning"
            aria-hidden="true"
          />
          Contigo en Casa
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="main-navigation"
          aria-expanded={expanded}
          aria-label="Abrir menú de navegación"
          onClick={() => setExpanded((current) => !current)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div
          id="main-navigation"
          className={`navbar-collapse collapse${expanded ? " show" : ""}`}
        >
          <ul className="navbar-nav ms-auto align-items-lg-center gap-2 fs-5">
            {links.map((link) => {
              const active = pathname === link.href;

              return (
                <li className="nav-item" key={link.href}>
                  <Link
                    className={`nav-link fw-bold${
                      active ? " active text-warning" : " text-white"
                    }`}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setExpanded(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}

            {currentUser?.role === "admin" && (
              <li className="nav-item">
                <Link
                  className={`nav-link fw-bold ${
                    pathname === "/admin"
                      ? "active text-warning"
                      : "text-white"
                  }`}
                  href="/admin"
                  aria-current={pathname === "/admin" ? "page" : undefined}
                  onClick={() => setExpanded(false)}
                >
                  <i className="bi bi-shield-lock me-1" aria-hidden="true" />
                  Administración
                </Link>
              </li>
            )}

            <li className="nav-item">
              <Link
                className={`nav-link fw-bold ${
                  pathname === "/cuenta"
                    ? "active text-warning"
                    : "text-white"
                }`}
                href="/cuenta"
                aria-current={pathname === "/cuenta" ? "page" : undefined}
                onClick={() => setExpanded(false)}
              >
                Cuenta
              </Link>
            </li>

            <li className="nav-item ms-lg-2">
              <Link
                className={`btn btn-warning fw-bold px-4 rounded-pill shadow-sm${
                  pathname === "/donaciones" ? " active" : ""
                }`}
                href="/donaciones"
                onClick={() => setExpanded(false)}
              >
                <i
                  className="bi bi-heart-fill me-1"
                  aria-hidden="true"
                />
                Donar
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

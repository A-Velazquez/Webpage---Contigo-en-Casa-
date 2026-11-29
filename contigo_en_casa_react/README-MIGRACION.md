# Migración React — Contigo en Casa

Esta carpeta está pensada para copiar su contenido dentro de `contigo_en_casa_react/` en tu clon local de la rama `migration`. No contiene commits ni realiza operaciones con GitHub.

## Qué incluye

- Rutas Next.js: Inicio, Videoteca, Consultorio, Cuenta y Donaciones.
- Componentes compartidos de navegación y pie de página.
- Componentes independientes para tarjetas y modal de video.
- Servicios separados para API, autenticación y videoteca.
- Tipos TypeScript para las respuestas y los datos usados por la interfaz.
- Script para usar el puerto 3001 en Next.js, dejando Express en el 3000.

## Recursos originales que debes copiar

Desde la carpeta raíz del repositorio, copia:

- `public/images/imagenTituloFondo.jpg` a `contigo_en_casa_react/public/images/imagenTituloFondo.jpg`
- `public/data/videos.json` a `contigo_en_casa_react/public/data/videos.json`

El ZIP incluye `copiar-recursos.ps1` para automatizarlo si extraes el ZIP dentro de la raíz del repositorio y ejecutas PowerShell desde esa raíz.

## Ejecutar

1. Terminal 1, en la raíz del repositorio: `npm install` (si aún no instalaste dependencias) y `npm start`.
2. Terminal 2: `cd contigo_en_casa_react`, luego `npm install` y `npm run dev`.
3. Abre `http://localhost:3001`.

El backend Express escucha por defecto en `http://localhost:3000`. Debe existir el `.env` que ya usa el backend. Si usas otra URL, crea `contigo_en_casa_react/.env.local` a partir de `.env.local.example` y modifica `NEXT_PUBLIC_API_URL`.

## Notas importantes

- El frontend no reemplaza el backend Express/MongoDB ni modifica sus rutas.
- La sesión sigue guardándose en `localStorage` con la clave `cec_usuario`, igual que en el proyecto anterior. Esto mantiene compatibilidad, pero no equivale a una sesión segura basada en cookies HttpOnly.
- La sección de donaciones solo selecciona un monto y enlaza al sitio oficial de INADEJ. El proyecto original no tenía una pasarela de pago, así que esta versión no procesa pagos ni pide datos bancarios.
- La consulta de IA es orientación preliminar y no sustituye atención profesional.
- No subas `.env` ni `.env.local` al repositorio.

## Arquitectura

`app/` compone las páginas y rutas. `components/` contiene UI por funcionalidad. `lib/` contiene operaciones de infraestructura (HTTP, login y catálogo de videos), sin mezclarlas con JSX. `types/` define contratos de TypeScript.

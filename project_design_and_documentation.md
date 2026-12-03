# Project Design & Technical Documentation: Contigo en Casa

## 1. Project Overview
**Contigo en Casa** is a web platform created to support families and caregivers who take care of patients at home. The platform provides accessible educational video tutorials, personalized care plans, virtual consultation requests, and donation options. 

During development—specifically on the `feature/secure-auth` branch—our team implemented a secure authentication system to protect user accounts and caregiving information, and migrated our front-end from standard HTML/CSS/JavaScript into a modern, modular **React (Next.js)** application.

---

## 2. System Workflow
To make sure the website is easy to navigate for caregivers of all ages, the application follows a clear user and data workflow:

1. **Home & Notices (`/`):** Visitors land on the main page where they can read important announcements (`Notice`), learn about the project, and access the navigation menu.
2. **Educational Video Library (`/videoteca`):** Users can browse, filter, and watch practical caregiving tutorials (such as patient mobilization, postural care, diaper changing, and bed-sheet changing) in an interactive video modal.
3. **Authentication & Account Access (`/cuenta`):** 
   - New users can create an account, and existing users can log in.
   - Our `secure-auth` implementation validates credentials, manages active sessions (`sessionStorage`), and uses backend middleware (`authMiddleware.js`) to restrict private routes.
4. **Care Plans & Virtual Consultation (`/mis-planes` & `/consultorio`):** Once logged in, users can view or manage assigned patient care plans (`CarePlan`) and submit consultation forms (`ConsultorioForm`) to ask for guidance.
5. **Donations & Admin Panel (`/donaciones` & `/admin`):** Visitors can support the initiative through donations, while authorized administrators have a dedicated panel to manage users, notices, and content.

*(Tip: Insert a simple flowchart diagram here made in Draw.io or Canva showing: `User -> Home Page -> Public Sections (Videoteca / Donations) OR Login/Register -> Authenticated Area (My Care Plans / Consultation / Admin Panel)`)*

---

## 3. Design Compilation (Sketches & Wireframes)
Before coding the interface, we planned the visual layout so that busy or stressed caregivers could find information quickly without feeling overwhelmed.

### A. Initial Sketches & Layout Structure
*[Insert photos of your initial hand-drawn sketches or wireframe notes here]*
- **Navigation Bar & Footer:** Designed to stay consistent across every screen (`Navbar.tsx` and `Footer.tsx`) with clear labels: *Inicio, Videoteca, Consultorio, Mis Planes, Donaciones,* and *Cuenta*.
- **Visual Hierarchy:** We used a welcoming hero banner (`imagenTituloFondo.jpg`) and card-based layouts for videos and care plans so content looks organized on both computers and phones.

### B. UI Evolution (HTML Prototype to React/Next.js)
*[Insert screenshots of your running web pages: Home, Videoteca, Login/Account, and Care Plans]*
- **Phase 1 (Static HTML/CSS/JS):** We first built working prototypes (`index.html`, `videoteca.html`, `cuenta.html`, `consultorio.html`) to test how the forms and video player worked.
- **Phase 2 (React Component Architecture):** We migrated the interface into reusable React components (`VideoLibrary`, `AccountPanel`, `CarePlansPanel`, `AdminPanel`) so the UI updates smoothly without reloading the whole page.

---

## 4. Folder Structure & In-Code Documentation Guide
Our repository is organized into a Node.js/Express backend (`src/`), our initial static front-end (`public/`), and our migrated React/Next.js application (`contigo_en_casa_react/`).

### Project Structure
```text
Webpage---Contigo-en-Casa-/
├── src/                        # Backend server, database models, and API routes
│   ├── controllers/            # Logic for consultations and video library
│   ├── middleware/             # Authentication protection (authMiddleware.js)
│   ├── models/                 # Data schemas (User, CarePlan, Notice)
│   └── routes/                 # API endpoints (auth, admin, CarePlans, api)
├── public/                     # Initial HTML/CSS/JS prototype & educational videos
├── contigo_en_casa_react/      # Modern React (Next.js + TypeScript) front-end
│   ├── app/                    # App pages (admin, consultorio, cuenta, donaciones, mis-planes, videoteca)
│   ├── components/             # Reusable UI panels (AccountPanel, VideoLibrary, CarePlansPanel, etc.)
│   ├── lib/                    # Services for API calls, auth session handling, and video filtering
│   └── types/                  # TypeScript interfaces for clean data handling
└── DEV_LOG.md & PROMPT_LOG.md  # Development tracking and progress logs
```

### In-Code Documentation Standards
Across our codebase, we kept clear in-code documentation so every teammate can understand how each part works:
- **Service & Middleware Comments:** Explaining how authentication sessions are checked (`authService.ts` and `authMiddleware.js`) and how data is fetched from the API (`apiClient.ts`).
- **Component & Type Definitions:** Using TypeScript interfaces (`types/auth.ts`, `types/carePlan.ts`, `types/video.ts`) and comments inside React components to document what data each screen handles.
- **Development Logs:** Keeping `DEV_LOG.md` updated to track major architectural steps, such as our migration guide (`README-MIGRACION.md`).
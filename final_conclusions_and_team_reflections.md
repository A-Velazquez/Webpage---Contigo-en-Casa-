# Final Conclusions & Team Reflections: Contigo en Casa

## 1. Challenges & Solutions During Development

Developing **Contigo en Casa**—from a basic prototype to a full-stack platform with secure authentication and a React front-end—brought several technical and teamwork challenges. Here are the main ones and how we solved them:

- **Challenge 1: Implementing Secure User Authentication (`feature/secure-auth`)**
  - _The Problem:_ Since the platform handles personal user accounts, consultation forms, and patient care plans, simple front-end form checks were not enough to protect private routes or verify user roles (such as regular caregivers vs. administrators).
  - _The Solution:_ We created a dedicated `feature/secure-auth` branch to build and test our authentication flow safely. On the backend, we implemented route protection using `authMiddleware.js` and role verification (`admin.js`, `promote-admin.js`), while on the front-end we created `authService.ts` and `sessionStorage.ts` to handle user sessions cleanly.

- **Challenge 2: Migrating from Static HTML/CSS/JS to React (Next.js)**
  - _The Problem:_ As we added more sections (_Videoteca_, _Consultorio_, _Mis Planes_, _Donaciones_, _Admin_), maintaining separate HTML and vanilla JavaScript files became repetitive and harder to scale.
  - _The Solution:_ We migrated the front-end into a modular Next.js and TypeScript project (`contigo_en_casa_react/`). Breaking the UI into reusable components like `VideoLibrary`, `CarePlansPanel`, and `AccountPanel` made our code much cleaner and easier for the whole team to work on simultaneously.

- **Challenge 3: Organizing Video Content & Filtering**
  - _The Problem:_ Our educational video library needed to load caregiving tutorials smoothly and let users filter them without delays.
  - _The Solution:_ We structured our video metadata using a JSON catalog (`videos.json`) and built dedicated filtering logic (`videoFilter.ts` and `VideoModal.tsx`) so caregivers can quickly find and watch the exact tutorial they need.

---

## 2. Final Reflection & Real-World Application

Building **Contigo en Casa** taught us how different layers of a web application—UI design, front-end components, API services, and backend authentication—connect to solve a real human need. We learned that good software is not just about writing code that runs, but about organizing the project structure and protecting user data so people can trust the platform.

**How this could be used in real life:**
In the real world, **Contigo en Casa** could be adopted by clinics, rehabilitation centers, or community health programs to support family caregivers.
But, we dont have to go that far, because this project might be able to have a real impact on INADEJ, helping people without access to valuable information which is offered on our website

- **Hospital Discharge Support:** Doctors and nurses could assign specific `CarePlans` and recommend exact tutorials from the `Videoteca` (like proper patient mobilization or postural care) before a patient goes home.
- **Remote Follow-Up:** Caregivers who cannot easily travel to a clinic could use the `Consultorio` module to send questions and receive timely guidance.
- **Community Funding:** Non-profit organizations could use the `Donaciones` module to fund caregiving supplies for low-income families.

---

## 3. Team Member Reflections

### Adrian Isaac Velazquez Ramirez

- **Personal Reflection:** If this project has taught me something other than the knowledge of web development is that, even as tedious as it seems, sometimes you have to re-do most of the work to have a better final product. I saw this reflected when implementing the react technology and when in Render I had to implement a web project instead of a static page.

### Santiago

- **Personal Reflection:** I really enjoyed this project because it is something that hopefully in the future can actually help INADEJ and have a positive impact in a lot of people. I think its super important to use our technological abilities to actually help people who are in need and return to the society.
Aditionally, I learned a bunch of new stuff during this project, so I really liked that. Although, its true that its been one of the hardest projects that I have worked with, specially because of the time, since we were learning and implementing stuff at a very fast rate, so it was very much stressful. We also dealt with a lot of porblems during the project, like bugs, errors in deployment, errors in functionalities, etc... but we were able to take care of them.
At the end, considering the goods and the bads, I did kind of liked the project and Im happy with the result

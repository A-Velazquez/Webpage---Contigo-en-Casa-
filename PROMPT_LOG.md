# Team AI Prompt & Audit Log

**Project Name:** Contigo en Casa  
**Team Members:** Santiago López Estrada, Adrián Isaac Velázquez Ramírez, Victor Jacquinot Fega
**SDG Goal Target:** Good Health and Well-being and Reduced Inequalities

---

## Week [1] Log Entry

_Duplicate this section for each week. If no AI was used this week, state: "No Generative AI was used in Week X."_

### 1. High-Level Goal

_What feature, component, or bug were you trying to solve this week?_

- **Elements sharing the same space:** Making sure that two elements align alongside each other in the same width

### 2. The Interaction Log

_Document the primary prompts you used to generate the base code._
If two elements are surrounded by divs, one containing a background image and text, and the other one text with a button. How can I make it so the second element doesn’t go to the next line?

| AI Tool Used       | Exact Initial Prompt                                                                                                          | What the AI Generated (Summary/Snippet)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| :----------------- | :---------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| _e.g., ChatGPT-4o_ | _"Necesito que estos elementos al principio de una pagina están los dos un lado del otro y que llenen el ancho de la página"_ | Generated full CSS structure (´/_ Contenedor principal para alinearlos en fila _/.hero-section {display: flex;width: 100%;flex-wrap: wrap; /_ Permite que en pantallas pequeñas se apilen si es necesario _/}/_ Título (ahora ocupa el 60% del ancho) _/#paginaTitulo {background-image:url("../images/imagenTituloFondo.jpg");background-repeat: no-repeat;background-size: cover;background-position: center;width: 60%;min-height: 500px; padding: 30px;box-sizing: border-box;}/_ Estilo del texto del título _/#tituloPagina {display: flex;justify-content: center;font-size: 56px;font-family: "Comic Papyrus", "Comic Sans MS", Papyrus, sans-serif;font-weight: bold;color: #1e3c5a;margin-top: 200px;margin-bottom: 20px;}/_ Contenedor de donación (ahora ocupa el 40% para sumar 100% en total) _/#contenedorDonacion {box-sizing: border-box;width: 40%;padding: 30px; /_ Opcional: da espacio interno similar al título _/ |
| }´).               |

### 3. The Human Audit & Modifications

_What did the AI get wrong or omit? What manual changes did you make to integrate this code into your existing application structure? (Write 2-3 sentences explaining your adjustments)._

- **What we changed/added:** The entire code proposed wasn’t necessary and some elements that were given, mainly the percentages of the width, we were having problems with so we changed them.

### 4. Integration & Learnings

_How does this code integrate with the rest of your system? What is the core mechanism you learned?_

- **Core Mechanics:** This is the first thing that user would see when entering the webpage, so it is really important to make a good first impression

### 5. Oral Defense Self-Check

- [x] We can explain every single line of this code.
- [x] We understand how the asynchronous operations/CSS classes used here affect other components.
- [x] We know exactly which file and line numbers this code is located in our repository.

### 1. High-Level Goal

_What feature, component, or bug were you trying to solve this week?_

- \*\*Designing the core landing page (index.html) and the care video library (videoteca.html) for the "Contigo en Casa" project, integrating professional Google Fonts, Bootstrap components, responsive cards, icons, and contextual images.

### 2. The Interaction Log

_Document the primary prompts you used to generate the base code._

AI Tool Used: Gemini

Prompt: "Recommend professional font pairings from Google Fonts for a healthcare and community social project landing page, and show me how to include them in HTML/CSS."

What the AI Generated: Suggested pairing Poppins for headers and Roboto for body text, along with standard HTML <link> elements to load them. (\*Note: I included the links to include the fonts but I have not implemented them in the css, this will be done later when the page's structure is more defined)

Prompt: "What Bootstrap 5 components and utility classes can I use to build a clean video gallery layout with cards, badges, and responsive grid columns for mobile and desktop?"

What the AI Generated: Provided HTML structure utilizing Bootstrap cards, col-md-6 col-lg-4, custom badge styles, and image overlay wrapper classes.

Prompt: "Where can I source placeholder images or icons for a healthcare project, and how can I overlay a play button icon on top of a video thumbnail using Bootstrap and custom CSS?"

What the AI Generated: Suggested Unsplash stock image URLs for care contexts, Bootstrap Icons (bi-play-circle-fill), and a CSS absolute overlay layout using .play-overlay.

### 3. The Human Audit & Modifications

_What did the AI get wrong or omit? What manual changes did you make to integrate this code into your existing application structure? (Write 2-3 sentences explaining your adjustments)._

- **What we changed/added:** The AI-generated code included generic template text and placeholder links. I manually replaced all this to reflect the exact mission and context of INADEJ and the "Contigo en Casa" program. I also mapped out the actual relative navigation paths (./index.html, ./videoteca.html, ./appointment.html, ./donations.html)and implemented the css.

### 4. Integration & Learnings

_How does this code integrate with the rest of your system? What is the core mechanism you learned?_

- **Core Mechanics:** Core Mechanics: The user interface relies on Bootstrap's grid system and flexbox utilities to adapt across mobile and desktop screens. I practiced how to combine Bootstrap's responsive breakpoints with custom CSS positioning (position-relative and absolute overlays) to create interactive visual effects, like the hover dimming and play button overlay on video cards without breaking responsiveness.

### 5. Oral Defense Self-Check

- [ x ] We can explain every single line of this code.
- [ x ] We understand how the asynchronous operations/CSS classes used here affect other components.
- [ x ] We know exactly which file and line numbers this code is located in our repository.

## Week [2] Log Entry

### 1. High-Level Goal

_What feature, component, or bug were you trying to solve this week?_

- **Getting videos for "videoteca" that are of fair use**
- **That the filtering in "videoteca" works as expected**
- **That "videoteca" works also in github pages**

### 2. The Interaction Log

_Document the primary prompts you used to generate the base code._

| AI Tool Used   | Exact Initial Prompt                                                                                             | What the AI Generated (Summary/Snippet)                                                                                        |
| :------------- | :--------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------- |
| _e.g., Claude_ | _"How could I implement videos regarding health-care from a website or api, making sure they are from fair use"_ | You can get the videos primarly for internet archive. Ill help you gather the videos and then you can use them in your webpage |

### 3. The Human Audit & Modifications

_What did the AI get wrong or omit? What manual changes did you make to integrate this code into your existing application structure? (Write 2-3 sentences explaining your adjustments)._

- **What we changed/added:** The entire code proposed wasn’t necessary and some elements that were given, mainly the percentages of the width, we were having problems with so we changed them.

### 4. Integration & Learnings

_How does this code integrate with the rest of your system? What is the core mechanism you learned?_

- **Core Mechanics:** This is the first thing that user would see when entering the webpage, so it is really important to make a good first impression

### 5. Oral Defense Self-Check

- [x] We can explain every single line of this code.
- [x] We know exactly which file and line numbers this code is located in our repository.

### 1. High-Level Goal

_What feature, component, or bug were you trying to solve this week?_

- \*\*Designing the core landing page (index.html) and the care video library (videoteca.html) for the "Contigo en Casa" project, integrating professional Google Fonts, Bootstrap components, responsive cards, icons, and contextual images.

### 2. The Interaction Log

_Document the primary prompts you used to generate the base code._

AI Tool Used: Gemini

Prompt: "Recommend professional font pairings from Google Fonts for a healthcare and community social project landing page, and show me how to include them in HTML/CSS."

What the AI Generated: Suggested pairing Poppins for headers and Roboto for body text, along with standard HTML <link> elements to load them. (\*Note: I included the links to include the fonts but I have not implemented them in the css, this will be done later when the page's structure is more defined)

Prompt: "What Bootstrap 5 components and utility classes can I use to build a clean video gallery layout with cards, badges, and responsive grid columns for mobile and desktop?"

What the AI Generated: Provided HTML structure utilizing Bootstrap cards, col-md-6 col-lg-4, custom badge styles, and image overlay wrapper classes.

Prompt: "Where can I source placeholder images or icons for a healthcare project, and how can I overlay a play button icon on top of a video thumbnail using Bootstrap and custom CSS?"

What the AI Generated: Suggested Unsplash stock image URLs for care contexts, Bootstrap Icons (bi-play-circle-fill), and a CSS absolute overlay layout using .play-overlay.

### 3. The Human Audit & Modifications

_What did the AI get wrong or omit? What manual changes did you make to integrate this code into your existing application structure? (Write 2-3 sentences explaining your adjustments)._

- **What we changed/added:** The AI-generated code included generic template text and placeholder links. I manually replaced all this to reflect the exact mission and context of INADEJ and the "Contigo en Casa" program. I also mapped out the actual relative navigation paths (./index.html, ./videoteca.html, ./appointment.html, ./donations.html)and implemented the css.

### 4. Integration & Learnings

_How does this code integrate with the rest of your system? What is the core mechanism you learned?_

- **Core Mechanics:** Core Mechanics: The user interface relies on Bootstrap's grid system and flexbox utilities to adapt across mobile and desktop screens. I practiced how to combine Bootstrap's responsive breakpoints with custom CSS positioning (position-relative and absolute overlays) to create interactive visual effects, like the hover dimming and play button overlay on video cards without breaking responsiveness.

### 5. Oral Defense Self-Check

- [ x ] We can explain every single line of this code.
- [ x ] We know exactly which file and line numbers this code is located in our repository.


## Week [3] Log Entry

### 1. High-Level Goal

- **Modularizing CSS Architecture & Initializing Backend:** Reorganizing a growing, monolithic CSS codebase into clean, dedicated component files and setting up a Node.js Express server with REST API endpoints and Virtual Consultation views (`consultorio.html`).

### 2. The Interaction Log

| AI Tool Used | Exact Initial Prompt | What the AI Generated (Summary/Snippet) |
| :--- | :--- | :--- |
| *Gemini* | *"How can I refactor a growing CSS file into a clean, modular structure for components and layouts in a Node/Express project?"* | Suggested splitting styles into dedicated files (`global.css`, `consultorio.css`) to prevent specificity conflicts and ease team collaboration. |
| *Gemini* | *"How do I initialize an Express server in Node.js, configure JSON body-parsing middleware, and handle basic HTTP errors for routes?"* | Provided Express boilerplate code (`express()`, `express.json()`) and route configurations for incoming API requests. |

### 3. The Human Audit & Modifications

- **What we changed/added:** We modularized the style files according to our exact directory tree, ensuring that `global.css` loads prior to view-specific stylesheets. We also configured Express middleware explicitly to handle incoming JSON payloads from the consultation forms.

### 4. Integration & Learnings

- **Core Mechanics:** CSS modularity scales projects efficiently when multiple developers collaborate. Understanding Express middleware is essential for safely routing asynchronous frontend data to backend controllers.

### 5. Oral Defense Self-Check

- [x] We can explain every single line of this code.
- [x] We know exactly which file and line numbers this code is located in our repository.

---

## Week [4] Log Entry

### 1. High-Level Goal

- **Google Gemini AI Integration and System Architecture Refactoring:** Connecting the backend controller (`consultaController.js`) to the Gemini AI API, securing credentials via `dotenv`, implementing prompt engineering for healthcare guidance, refactoring the consultorio UI, and generating dynamic AI health tips with fallback resilience.

### 2. The Interaction Log

| AI Tool Used | Exact Initial Prompt | What the AI Generated (Summary/Snippet) |
| :--- | :--- | :--- |
| *Gemini* | *"How do I securely call the Google Gemini REST API from an Express controller using `fetch` and system instructions for an empathetic medical assistant?"* | Generated an asynchronous `async/await` fetch structure passing `system_instruction` and user contents safely using environment variables (`process.env.AI_API_KEY`). |
| *Gemini* | *"How can I refactor the consultorio view to focus solely on the AI form and dynamically pull real-time health tips on the homepage with a fallback mechanism?"* | Provided refactored HTML templates with loading spinner states, along with a `try/catch` fallback pattern in the controller to handle API rate limits (`503 UNAVAILABLE`) gracefully. |

### 3. The Human Audit & Modifications

- **What we changed/added:** We tailored the system prompt specifically for INADEJ's "Contigo en Casa" program in Arandas, restricting the AI to safe, preliminary caregiving guidance. We also cleaned up client-side template scripts (`index.js`, `consultorio.js`) to show the AI answers. Also, for the fallback patterns, the AI provided a confusing solution that used different API models, so a knew API key needed to be used. Since the code was significantly harder to understand implementing this, we didn´t implement this fallback mechanism.

### 4. Integration & Learnings

- **Core Mechanics:** Environment variable isolation protects sensitive keys from public exposure. The AI shows it´s answers on the desired pages, although it can be really slow since we are using a free tier model.

### 5. Oral Defense Self-Check

- [x] We can explain every single line of this code.
- [x] We know exactly which file and line numbers this code is located in our repository.


### Week [5] Log Entry
### 1. High-Level Goal
- Migrating the frontend to React and Next.js: Organizing the existing website into pages and reusable components while keeping the Express backend and its existing API functionality.
- Understanding the new project structure: Separating the interface, API communication, application services and TypeScript data types.
- Troubleshooting migration issues: Resolving component import problems and understanding which React components need client-side behavior.

### 2. The Interaction Log
AI Tool Used: ChatGPT
General assistance requested: Help understanding how to structure the new React frontend with Next.js, how to distribute the existing website sections into pages and reusable components, and how to connect the new frontend with the Express backend. I also requested explanations and debugging help when some components or imports were not being recognized correctly.

### What the AI Generated / Suggested: 
The assistance focused on explaining the purpose of the Next.js App Router and proposing a separation between pages, shared components, API services and TypeScript types. It also helped clarify when a component needs client-side rendering because it uses React hooks or browser events, and how the frontend can make requests through a shared API client instead of repeating request logic in every component.

### 3. The Human Audit & Modifications
- What we changed/added: We adapted the suggested structure to the actual content and organization of our project instead of using a generic template. We kept the existing Express backend and connected the new frontend to it through the API client and the /backend rewrite. We also adjusted page names, navigation links, styles and component imports to match the files that actually existed in our repository.

### 4. Integration & Learnings
- Core Mechanics: I learned that Next.js uses the app directory to define pages and routes, while components can be reused in different parts of the interface. The lib folder keeps communication with the backend separate from the visual components, which makes the code easier to maintain. I also learned that React state and effects require client components, while pages can remain server components when they only need to render content.

### 5. Oral Defense Self-Check
- [ x] I can explain how a Next.js route is created and how it uses the components inside the project.
- [ x] I can trace a request from a React component through the API client to the Express backend.
- [ x] I can explain why some components use "use client" and others do not.


### Week [6] Log Entry
### 1. High-Level Goal
- Improving account security: Replacing the earlier basic account handling with a session-based authentication system.
- Protecting passwords and sessions: Using password hashing and storing session information in MongoDB.
- Restricting access: Separating normal user permissions from administrator permissions.
### 2. The Interaction Log
AI Tool Used: ChatGPT

### General assistance requested: 
Help designing and understanding a more secure authentication flow for the project. I requested explanations of password hashing, session handling, protected routes, role verification and how these parts should work together between Express and MongoDB.

What the AI Generated / Suggested: The assistance explained how bcrypt can hash passwords before saving them, how express-session can maintain a logged-in session, and how connect-mongo can store sessions in the database. It also helped organize the authentication flow into separate routes and middleware functions for checking a valid session and checking a user's role. Suggestions were also given for cookie settings and limiting repeated login and registration attempts.

### 3. The Human Audit & Modifications

- What we changed/added: We adapted the authentication structure to the models and routes already used by our Express backend. We configured the session store to use the existing MongoDB connection and set the cookie options according to the local and production environments. We also made sure that new accounts receive the normal user role by default and that the role is not accepted as an editable value from the registration form.

### 4. Integration & Learnings
- Core Mechanics: The frontend sends the login information to Express, but the backend is responsible for validating it and creating the session. The browser receives a session cookie, while the session data is stored on the server side in MongoDB. Protected endpoints use middleware to identify the user from that session before allowing access to private information.

### 5. Oral Defense Self-Check
- [ x] I can explain the difference between hashing a password and encrypting it.
- [ x] I can describe how the browser's session cookie connects to the session stored in MongoDB.
- [ ]x I can explain the difference between authentication and authorization.


### Week [7] Log Entry
### 1. High-Level Goal
- Completing account management: Allowing registered users to update their profile information after logging in.
- Adding password changes: Requiring the current password before accepting a new one.
- Connecting the account interface with the backend: Keeping the user's information and navigation updated after account changes.
### 2. The Interaction Log
AI Tool Used: ChatGPT

### General assistance requested: 
Help implementing the profile editing and password change flows, including the backend endpoints, frontend forms, validation and the connection between the account interface and the authentication service.

What the AI Generated / Suggested: The assistance helped organize the update operations into separate API routes and explained how the authenticated user can be loaded from the session before modifying their account. It also suggested using an allowlist of editable fields, checking the current password before changing it, and showing clear loading, success and error states in the React interface.

### 3. The Human Audit & Modifications
- What we changed/added: We adapted the forms and endpoint structures to the existing User model and AccountPanel component. We restricted profile updates to the name and email fields, while password changes use a separate endpoint. We also connected the account interface with the navigation so it can refresh the displayed account options after login or logout.

### 4. Integration & Learnings
- Core Mechanics: The account component manages the form state and calls the authentication service. The service sends the request through the shared API client, and Express checks the session before updating the user in MongoDB. This helped me understand how an account update travels through the entire application instead of being handled only inside the frontend.

### 5. Oral Defense Self-Check
- [ x] I can trace the profile update request from AccountPanel.tsx to the database.
- [ x] I can explain why changing a password requires the current password.
- [ x] I can identify which fields a normal user is allowed to modify.


### Week [8] Log Entry
### 1. High-Level Goal
- Creating a care plan management system: Allowing each registered user to add, consult, edit and delete their own care plans.
- Storing information across sessions: Saving plans in MongoDB so they remain available after refreshing the page or logging in again.
- Protecting private information: Making sure users can only access plans that belong to their own accounts.

### 2. The Interaction Log
AI Tool Used: ChatGPT

### General assistance requested: 
Help designing the CRUD functionality for care plans, including the Mongoose model, REST API routes, validation rules and the React interface. I also requested help understanding how to associate every plan with its owner and prevent one account from accessing another account's plans.

What the AI Generated / Suggested: The assistance helped organize the model fields and the four CRUD operations, and explained how the user ID from the authenticated session should be used in database queries. It also suggested separating the frontend service from the visual component and using TypeScript interfaces to keep the data sent and received by the API consistent.

### 3. The Human Audit & Modifications
- What we changed/added: We adapted the fields and categories to the needs of our project, including the title, description, category, frequency and status of each care plan. We made the backend assign the owner from the authenticated session instead of trusting a user ID sent by the browser. We also connected the new component with the account system and added messages for loading, validation, successful operations and errors.

### 4. Integration & Learnings
- Core Mechanics: The React component collects the plan information and calls the care plan service. The service sends the request to an Express route, which checks the session, validates the data and queries MongoDB using both the plan ID and the authenticated user's ID when necessary. I learned how CRUD operations work as a complete flow and why ownership must be checked by the backend for every private operation.

### 5. Oral Defense Self-Check
- [ x] I can explain the purpose of each CRUD HTTP method used by the care plan API.
- [ x] I can explain how the userId field connects a plan with its owner.
- [ x] I can explain how the application prevents one user from editing another user's plan.


### Week [9] Log Entry
### 1. High-Level Goal
- Building the administrator dashboard: Creating a restricted area for managing public notices and registered accounts.
- Managing public information: Allowing administrators to create, consult, edit, hide, publish and delete notices.
- Managing account access: Allowing administrators to review registered users and activate or disable accounts.

### 2. The Interaction Log
AI Tool Used: ChatGPT

### General assistance requested: 
Help planning the administrator features and understanding how to protect the related API routes. I requested assistance with the relationship between administrator roles, backend middleware, notice management, user status management and the React dashboard.

What the AI Generated / Suggested: The assistance helped structure the notice model and the administrator endpoints, and explained how requireAuth and requireRole can be used together to protect the complete administrator router. It also suggested returning only safe user fields from the user-management endpoint and adding restrictions for sensitive account actions.

### 3. The Human Audit & Modifications
- What we changed/added: We adapted the notice categories and fields to the content of Contigo en Casa. We connected the administrator panel to the existing authentication system and made sure that the backend, not only the navigation menu, controls access to administrative operations. We also added protections against disabling the current administrator or the last active administrator.

### 4. Integration & Learnings
- Core Mechanics: The administrator panel first checks the identity and role of the current user. After the backend confirms that the session belongs to an administrator, the frontend loads notices and users through the admin service. Each management action then sends a separate request to an Express endpoint that checks the administrator permissions again before changing MongoDB data.

### 5. Oral Defense Self-Check
- [ x] I can explain why administrator permissions must be checked on the backend.
- [ x] I can trace how a notice created in the dashboard becomes available on the public home page.
- [ x] I can explain the difference between hiding a notice and deleting it.


### Week [10] Log Entry
### 1. High-Level Goal
- Improving validation and error handling: Making the registration, login and consultation endpoints more resilient to incomplete or unexpected requests.
- Keeping frontend and backend validation consistent: Checking the same important fields on both sides of the application.
- Adding request protection and testing: Applying a limit to consultation requests and verifying how the backend responds to invalid input.

### 2. The Interaction Log
AI Tool Used: ChatGPT

### General assistance requested: 
Help reviewing the validation already present in the authentication and consultation flows, identifying cases that could cause unexpected server errors, and making the frontend validation more consistent with the backend rules. I also requested explanations of request rate limiting and guidance for testing the API responses.

What the AI Generated / Suggested: The assistance helped organize defensive checks for request bodies and field types, validate allowed fields and value lengths, and handle external API errors without exposing internal details to the user. It also explained how a request limiter can restrict repeated calls to an endpoint and how to use command-line HTTP requests to test status codes.

### 3. The Human Audit & Modifications
- What we changed/added: We adapted the suggested checks to the existing validation rules of our project rather than replacing the current API structure. We updated the consultation form and its backend controller, improved the handling of missing request data in authentication routes, and added the consultation rate limiter. We then ran the Next.js production build and used curl to test incomplete login, registration and consultation requests.
- Testing note: The missing-data requests returned 400 Bad Request as expected. The consultation limit was added to the code, but the 429 Too Many Requests response was not observed during the deployed test, so that specific behavior remained unconfirmed.

### 4. Integration & Learnings
- Core Mechanics: Frontend validation makes the application easier to use by showing problems before sending a request. Backend validation is still necessary because requests can be sent without using the interface. I also learned to distinguish between different HTTP status codes: for example, 400 means the request data is invalid, while 429 indicates that a request limit has been reached.

### 5. Oral Defense Self-Check
- [ X] I can explain why validation must exist in both the frontend and backend.
- [ X] I can explain the difference between a validation error and a rate-limit response.
- [ X] I can describe how I tested the endpoints and interpreted their HTTP status codes.
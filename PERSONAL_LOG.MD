# Personal Developer Log

**Project Name:** Contigo en Casa  
**Member Log:** Santiago López Estrada
**Active Repository Path:** https://github.com/A-Velazquez/Webpage---Contigo-en-Casa-

## Personal Session [1] Log Entry

### ⏱️ Session Overview

- **Date:** 2026-09-07
- **Module/Feature Scope:** Changes in the html and css of the main page and foundation of the video library, giving it basic html and css

### Notes about my work

For this part, Adrián had already created a basic html and css structure for the main page, as well as creating dome of the other files that we might need. Starting from there, I modified the the css a little to give it a formal look and to have a matching color pallette with the organization.
In the html, I added new information about the project and added bootrastrap elements and icons.
Also, I did the skeleton of the video library. It is just a base to have an idea on how we would like it to look in the future.

### Notes about my teammates work (1st delivery)

Adrián is a very participative and willing teammate. He makes a good job on the work we assign on each other, and I think we make a great team because we have a very good communication and we are both equally commited to the project. He is an engaged teammate who does his work with a good quality and on time, and also helps me with my work when I have doubts.


---


## Personal Session [2] Log Entry

### ⏱️ Session Overview

- **Date:** 2026-10-09
- **Module/Feature Scope:** Modularize CSS architecture

### Notes about my work

In this session, I focused on reorganizing and cleaning up our CSS codebase. As the project began to grow, having styles spread out or duplicated was making it harder to maintain. I modularized the CSS architecture by splitting styles into dedicated files for components and layouts. This makes the project much more scalable, clean, and easier for both of us to work on without overriding each other's styles.



## Personal Session [3] Log Entry

### ⏱️ Session Overview

- **Date:** 2026-10-12
- **Module/Feature Scope:** Add Express server, REST API endpoints, and Virtual Consultation view. Also changes in interface

### Notes about my work

For this milestone, I worked on setting up the backend structure for our project. I initialized an Express server in Node.js and created RESTful API endpoints to connect our server with the frontend. I also built the initial Virtual Consultation view (`consultorio.html`) and made several UI adjustments to integrate it with the rest of the web application. Additionally, I configured basic error handling for HTTP requests and set up script execution commands in `package.json`.



## Personal Session [4] Log Entry

### ⏱️ Session Overview

- **Date:** 2026-10-21
- **Module/Feature Scope:** Gemini API integration for virtual consultory

### Notes about my work

In this session, I integrated the external Google Gemini AI API into our backend controller (`consultaController.js`). I configured environment variables using `dotenv` to securely store API keys without exposing them in the repository, and updated `.gitignore` accordingly. I also implemented system instructions to ground Gemini’s responses so it acts as an empathetic medical assistant tailored specifically to INADEJ's "Contigo en Casa" program in Arandas.



## Personal Session [5] Log Entry

### ⏱️ Session Overview

- **Date:** 2026-10-23
- **Module/Feature Scope:** Refactor Consultorio Virtual view and integrate dynamic AI health tips

### Notes about my work

In this session, I refactored `consultorio.html` and its client script (`consultorio.js`) to focus exclusively on the AI Virtual Consultation form, making sure there are interactive loading states, and clean response containers. I also extended our Google Gemini AI integration to dynamically generate daily medical and caregiving tips on the home page (`index.html`). I also created the (`index.js`) file to integrate the AI tips and other details

### Notes about my teammates work (2nd delivery)

Adrian did a very good job implementing, first, the test videos (until we get the real vidos from INADEJ) and making the video library page work. He included tags for all the videos and implemented a filter based on this tags, so users can easily filter out the videos they are not interested in. He also implemented a search system so users can search for the video itself, which is really useful.
He also solved an issue with github pages.

Victor's computer is not working so he was not able to work in the project yet, but I hope we can work together for the final delivery.


## Personal Session [6] Log Entry
## ⏱️ Session Overview
## - Date: 2026-11-26
## - Module/Feature Scope: Creating the new React frontend and starting the migration to Next.js
## Notes about my work
For this part of the project, I started working on the migration from the original HTML, CSS and JavaScript pages to a new frontend using React through Next.js. The main goal was to make the application easier to organize and maintain as it continued to grow. Instead of keeping the different screens as separate HTML documents, I worked with the Next.js App Router to create pages for the home page, video library, virtual consultation, account and donations.

I also worked on organizing the code into different folders according to their purpose. The app folder contains the pages and routes, components contains reusable interface elements, lib contains the functions used to communicate with the backend, and types contains the TypeScript definitions for the information used by the application. This separation helped me understand how a React application can be divided into smaller parts without losing the connection between them.

An important part of the migration was keeping the existing Express backend instead of rebuilding all its functionality. The new frontend communicates with it through a shared API client and a Next.js rewrite, allowing us to keep the backend and frontend running separately during development. I also had to understand which components needed to run on the client side because they use React state, effects or user interactions.

During this process, I encountered an import error because a component could not be found. I checked the actual folder structure and file names, corrected the import path, and confirmed that the application could compile again. This helped me understand how important it is to keep component names and import paths consistent when working with a larger project.


## Personal Session [7] Log Entry
## ⏱️ Session Overview
## - Date: 2026-11-28
## - Module/Feature Scope: Implementing secure authentication, user sessions and role-based access
## Notes about my work
After establishing the new frontend, I worked on improving the account system so that it would not only allow users to register and log in, but would also manage their sessions more securely. I updated the backend user model and authentication routes, and connected them with the new React account interface.

One of the main changes was introducing password hashing with bcrypt. Instead of saving the original password in the database, the application now hashes it before storing it. During login, the backend compares the submitted password with the saved hash. I also worked on configuring Express sessions with express-session and connect-mongo, so session information is stored in MongoDB instead of existing only in the server's memory.

In addition, I worked on the authentication middleware that checks whether a request belongs to a logged-in user and another middleware that checks whether the user has the required role. This allowed us to protect private routes and separate normal users from administrators.

I also added request limits to registration and login to reduce repeated attempts. During testing, I checked that protected routes returned an unauthorized response when no valid session was provided and that a normal user could not access administrator-only endpoints. I learned that hiding a link in the frontend is not enough to protect a feature; the backend must always verify the user's session and permissions.


## Personal Session [8] Log Entry
## ⏱️ Session Overview
## - Date: 2026-11-28
## - Module/Feature Scope: Adding account profile editing and password management
## Notes about my work
Once the basic authentication flow was working, I continued developing the account section. The goal was to allow users to manage their information after creating an account, instead of only being able to register, log in and close their session.

On the backend, I added the functionality to update the user's name and email, as well as a separate route to change the password. These operations require an authenticated session. I also made sure that the user can only update the fields that are allowed, so information such as the account role or status cannot be changed through the profile form.

For password changes, the application asks for the current password and checks that it is correct before saving the new one. The new password is then processed by the same hashing mechanism used during registration. This helped keep the password-handling logic consistent instead of creating a separate way to store passwords.

On the frontend, I expanded AccountPanel.tsx to include the profile view, profile editing and password change forms. I connected these forms to the authentication service and added loading states and messages for successful operations or errors. I also worked on keeping the navigation updated after logging in or out, so that the links shown to the user reflect the current session.

Through this part, I learned how a frontend form, an API service and a backend route work together to update information in the database while still checking that the request belongs to the correct user.


## Personal Session [9] Log Entry
## ⏱️ Session Overview
## - Date: 2026-11-28
## - Module/Feature Scope: Implementing the Care Plans CRUD functionality
## Notes about my work
For this session, I focused on adding a feature that allows each user to create and manage their own care plans. This was important because the project needed to let users add, consult, edit and remove information that remains saved after they leave the website or refresh the page, and we didmt really have anything that covered this functionalities previously.

I created the CarePlan model to define the information stored for each plan, including its title, description, category, frequency, status and the user who owns it. I also worked on the backend routes for the four CRUD operations: creating a plan, retrieving plans, updating a plan and deleting a plan. The routes validate the information received and require a valid user session.

A key part of this implementation was making sure that plans are associated with the authenticated user. The backend obtains the owner's ID from the session and does not trust an ID sent by the frontend. When retrieving, editing or deleting a plan, the database query checks both the plan ID and its owner. This prevents one user from accessing or changing another user's information.

For the frontend, I worked on the CarePlansPanel component, the related TypeScript types and the care plan service. The interface allows users to create new plans, view their saved plans, edit existing information and delete plans. I also added form validation and feedback messages so users know whether an operation was successful.

I tested the feature with more than one account. I checked that plans remained saved after refreshing the page, that a second account only saw its own plans, and that one user could not access a plan belonging to another account. This was one of the most useful parts of the project for understanding how persistent data and access control work together.


## Personal Session [10] Log Entry
## ⏱️ Session Overview
## - Date: 2026-11-28
## - Module/Feature Scope: Developing the administrator dashboard and management APIs
## Notes about my work
After completing the care plans section, I worked on the administrator dashboard. The purpose of this feature was to give authorized administrators a way to manage public notices and registered accounts without giving those permissions to regular users.

On the backend, I added the Notice model and the administrator routes. The notice model stores information such as the title, message, category, publication status and the administrator who created it. The routes allow an administrator to create, consult, update and delete notices. I also added endpoints to retrieve registered users and to activate or disable accounts.

The administrator routes use both authentication and role verification middleware. This means that the request first needs a valid session and then the user must have the administrator role. I also paid attention to which user information is returned by the API, so the password field is never included in the administrator's user list. Some restrictions were added as well, such as preventing an administrator from disabling their own account or the last active administrator.

On the frontend, I worked on the AdminPanel component and its service and types. The panel has separate sections for notices and users. Administrators can create and edit notices, publish or hide them, delete them, and activate or disable user accounts. The public home page can then retrieve the active notices and display them to visitors.

This part helped me understand the difference between frontend access and real backend authorization. The interface can hide the administration link from normal users, but the important protection is that the Express routes independently check the role before performing any operation.


## Personal Session [11] Log Entry
## ⏱️ Session Overview
## - Date: 2026-11-30
## - Module/Feature Scope: Improving data validation, error handling and final backend checks
## Notes about my work
During this session, I focused on improving the validation of the information received by the backend and making the forms more consistent with those validations. After implementing several new features, it was important to check that the server would not accept incomplete or unexpected data just because a user bypassed the frontend.

I reviewed the registration and login routes so that they could handle missing or incorrectly formatted request bodies without causing an internal server error. I also added or adjusted limits for fields such as names and email addresses, and made sure that the backend only accepts the fields that each operation is supposed to modify.

I also worked on the virtual consultation form. The frontend now checks the name and description before sending the request, removes unnecessary spaces and displays clearer validation messages. The backend performs its own validation again, checks the allowed consultation categories and rejects fields that are not part of the expected request. This is important because frontend validation improves the user experience, but the backend validation is what protects the application from invalid requests.

A request limit was also added to the consultation endpoint to reduce excessive calls to the external AI service. I tested the missing-data cases for registration, login and consultation using curl, and the server returned 400 Bad Request responses instead of crashing. I also ran the Next.js production build and checked the modified files for formatting problems before committing the changes.

One detail that remained unconfirmed was the 429 Too Many Requests response for the consultation limit in the deployed service. The invalid requests returned 400, but the 429 response was not observed during the test. I kept this distinction in mind instead of treating the rate-limit test as fully verified.


## Notes about final team integration
After these changes, the team continued with the final integration of the application. Adrián made a final update to the video library, replacing the previous catalog with five institutional care videos and using a shared thumbnail for them. This helped make the video section more directly connected to the material provided for the project. He also helped to deploy the website to a live server, because with the new changes the last deployment stopped working, so he put a lot of work in that area. Additionally, he helped with creting an admin account and he did some testing, and he also did the documentation documents.

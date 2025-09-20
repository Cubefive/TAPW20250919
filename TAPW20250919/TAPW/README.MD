

# Poker Team Tournament Manager

## Project Overview

This is a modern JavaScript single-page application (SPA) for managing poker team tournaments. It provides modules for player and team management, tournament setup, blind structures, timers, notifications, and more.

---

## Project Structure
/project-root │ ├── index.html # Main HTML entry point (minimal UI scaffolding) ├── package.json # NPM project config and dependencies ├── README.md # This file - project overview & instructions │ ├── /src # JavaScript source files (modularized by feature) │ ├── app.js # Main app initialization and routing │ ├── loginHandler.js # Login handling and authentication │ ├── playerManagement.js # Player Management module │ ├── teamManagement.js # Team Management module │ ├── notificationSystem.js # Notifications module │ ├── eventDelegator.js # Centralized event handling (optional) │ └── persistence.js # Data storage and retrieval (localStorage, files) │ ├── /styles # CSS files for styling │ └── main.css │ └── /assets # Static assets like images, favicon, fonts, etc. └── favicon.ico

 copy
javascript


---

## Module Responsibilities

- **app.js**  
  Entry point of the app. Initializes main UI containers, loads modules, and manages app state.

- **loginHandler.js**  
  Manages user login, authentication, and access control.

- **playerManagement.js**  
  Handles all player-related functionality: adding, editing, deleting players, displaying player lists, searching, and Excel import/export.

- **teamManagement.js**  
  Handles team creation, editing, deletion, team lists, and Excel import/export.

- **notificationSystem.js**  
  Manages notifications display and exporting notifications.

- **eventDelegator.js** (optional)  
  Centralizes event listeners to improve performance and code organization.

- **persistence.js**  
  Responsible for saving/loading tournament data, player/team info, and settings using localStorage or file exports/imports.

---

## Coding Guidelines

- Each module should only access and manipulate its own UI elements inside a container element it creates or receives as a parameter.
- IDs in HTML must be unique across the entire page.
- Use clear, descriptive variable and function names.
- Add comments for each function describing its purpose, inputs, and outputs.
- Export or expose only necessary functions from each module.
- Use ES modules and import/export syntax consistently.
- Avoid global variables unless absolutely necessary.
- Use the global `XLSX` object (loaded via CDN) for Excel operations; do not import XLSX as module unless using a bundler.

---

## How To Apply Code Changes

When you receive code changes or new features from me:

1. **File Identification**  
   Locate the file inside the `/src` folder (e.g., `playerManagement.js`).

2. **Function or Section Identification**  
   Search for the function or code block mentioned (e.g., `initPlayerManagement`).

3. **Replace or Insert Code**  
   - If I say "replace this function," select the entire function and overwrite it with the new code.  
   - If I say "add this helper function," paste it near the top or as instructed.  
   - If new files are provided, create them exactly as named inside `/src`.

4. **Save and Test**  
   After applying the changes, save all files and reload your app in the browser to test.

---

## Managing Duplicate IDs

- Always ensure your HTML elements have unique IDs.  
- Avoid duplicating entire UI sections statically in HTML if they are dynamically created by JavaScript.  
- If a UI section is created dynamically (e.g., Player Management), **remove** the static HTML for that section from `index.html` to avoid duplicates.

---

## Using the XLSX Library

- The XLSX library is included in `index.html` via CDN:

  ```html
  <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
 copy
Do not import XLSX as an ES module inside your JavaScript files.
Use the global XLSX object directly for Excel file operations.
Running the Project
Install dependencies:

 copy
javascript

npm install
Start the development server with Parcel:

 copy
javascript

npm run start
This will open the app in your browser with live reload.

Common Issues & Tips
Module Specifier Errors:
These happen if you try to import a library like xlsx directly in the browser without bundling. Use CDN and global XLSX instead.

Duplicate Element IDs:
Check your HTML and JavaScript to ensure no repeated IDs.

Container Element Errors:
When initializing modules, always pass valid DOM container elements.

404 for favicon.ico:
Add a favicon.ico file to /assets or add <link rel="icon" href="data:,"> in your HTML <head> to suppress the request.

How We Will Collaborate
I will provide you with exact file names and function names for any code changes.
I will give you the code snippets with clear instructions on where to place them.
You apply the changes and test.
You report any issues or questions.
We iterate until everything works smoothly.

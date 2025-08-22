# Copilot Instructions for w-app (Weather App)

## Project Overview
- **Frameworks:** React (JSX), Vite, TailwindCSS
- **Build Tool:** Vite (see `vite.config.js`)
- **Linting:** ESLint with custom config (`eslint.config.js`)
- **Styling:** TailwindCSS (see `src/index.css`)
- **API Usage:** Axios for HTTP requests (see `src/App.jsx`)

## Architecture & Key Files
- **Entry Point:** `src/main.jsx` mounts `App` to `#root` in `index.html`.
- **Main Component:** `src/App.jsx` (holds UI, state, and API logic)
- **Assets:** `src/assets/` for images/icons
- **Global Styles:** `src/index.css` (imports TailwindCSS)
- **Static Files:** `public/` (e.g., `vite.svg`)

## Developer Workflows
- **Start Dev Server:** `npm run dev` (hot reload via Vite)
- **Build for Production:** `npm run build`
- **Preview Production Build:** `npm run preview`
- **Lint:** `npm run lint` (uses ESLint config in `eslint.config.js`)

## Patterns & Conventions
- **React Function Components:** All UI logic in function components (see `App.jsx`).
- **State Management:** Use React hooks (`useState`, etc.) for local state.
- **API Calls:** Use Axios for HTTP requests. API keys are hardcoded in components (see `App.jsx`).
- **Styling:** Use Tailwind utility classes directly in JSX. Minimal use of custom CSS (`App.css`).
- **File Naming:** Use `.jsx` for React components, `.css` for styles.
- **Linting Rules:** Unused variables starting with uppercase or underscore are ignored (`eslint.config.js`).

## Integration Points
- **External APIs:** Weather data fetched via Axios (API key in `App.jsx`).
- **Plugins:** Vite plugins for React (SWC) and TailwindCSS (`vite.config.js`).

## Examples
- **Component Pattern:**
  ```jsx
  function App() {
    const [city, setCity] = useState("");
    // ...
  }
  ```
- **API Call Pattern:**
  ```js
  axios.get(`https://api.example.com?city=${city}&key=${API_KEY}`)
  ```
- **Tailwind Usage:**
  ```jsx
  <div className="min-h-screen flex flex-col items-center bg-blue-400">...</div>
  ```

## Recommendations for AI Agents
- Follow the patterns in `App.jsx` for new components and API integrations.
- Use Tailwind utility classes for styling; avoid custom CSS unless necessary.
- Reference `vite.config.js` and `eslint.config.js` for build/lint conventions.
- Place new assets in `src/assets/` and static files in `public/`.
- Use the provided npm scripts for all build and lint tasks.

---

If any section is unclear or missing, please provide feedback to improve these instructions.

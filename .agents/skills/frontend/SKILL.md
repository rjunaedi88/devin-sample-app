---
name: frontend
description: How to build, run, lint, and test the devin-sample-app frontend (React + Vite). Use when working in the frontend/ directory.
---

# frontend

React single-page app for devin-sample-app, built with Vite.

- Location: `frontend/`
- Stack: React + Vite (JavaScript)
- Entry: `src/main.jsx` → `src/App.jsx`

## Prerequisites

- Node.js 20+ and npm

## Commands (run from `frontend/`)

```bash
npm install        # install dependencies
npm run dev        # dev server on http://localhost:5173
npm run build      # production build to dist/
npm run lint       # eslint
npm run preview    # preview the production build
```

## Backend integration

- `src/App.jsx` fetches `/api/hello` and renders the JSON response.
- The Vite dev server proxies `/api` to the backend on `http://localhost:8080`
  (see `frontend/vite.config.js`). Start the backend first so the UI can load
  data; otherwise the page shows a "Could not reach backend" message.

## Coding standards

- Keep components focused and reusable.
- Keep business logic out of presentational components.
- Follow accessibility best practices.

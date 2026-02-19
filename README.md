# Netflix-Style React Frontend (Demo)

A Netflix-inspired frontend built with **React + Vite + TypeScript**, featuring **demo authentication (localStorage)** and a **movie dashboard** powered by the **OMDB API**.

## Features

- **Signup + Login** with client-side validation
- **Demo authentication** (no backend): credentials + session stored in `localStorage`
- **Dashboard** that fetches movies from OMDB
- **Search** movies by name
- **Loading + error states** for API requests
- **Protected route** (`/dashboard`) via React Router
- **Responsive UI** (mobile + desktop) with CSS Modules

## Tech Stack

- React (functional components + hooks)
- React Router
- TypeScript
- Vite
- CSS Modules

## Getting Started

Install and run:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## OMDB API

This project uses:

- **Base URL**: `https://www.omdbapi.com/`
- **API key**: embedded in `src/services/omdb.ts` for demo purposes

For a real app, move the key to an environment variable and proxy requests server-side.

## Folder Structure

```
src/
  components/   # reusable UI components
  context/      # auth state (localStorage-backed)
  pages/        # Login / Signup / Dashboard
  services/     # API calls (OMDB)
  styles/       # CSS Modules + global styles
```

## Notes (Demo Auth)

- Credentials are stored locally in the browser.
- This is **not secure** and is only intended as a frontend demo until a backend is added.


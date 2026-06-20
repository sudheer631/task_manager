# Task Manager — Frontend

Built with **React + Vite**, **React Router**, and **Axios**.

## Folder structure

```
frontend/
├─ src/
│  ├─ components/   # Navbar, DarkModeToggle, FilterBar, TaskCard, Loader, EmptyState
│  ├─ pages/         # Dashboard, AddTask
│  ├─ services/      # api.js (Axios calls to the backend)
│  ├─ App.jsx         # Routes + theme state
│  ├─ main.jsx
│  └─ index.css       # design tokens, layout, components
├─ index.html
└─ package.json
```

## Setup

```bash
cd frontend
npm install
cp .env.example .env   # adjust VITE_API_URL if your backend isn't on :5000
npm run dev
```

The app runs at `http://localhost:5173` and expects the backend at the URL set in `VITE_API_URL` (defaults to `http://localhost:5000`).

## Pages

- **Dashboard (`/`)** — lists all tasks as cards, with status filters (All / Pending / In Progress / Completed), a complete action, and a delete action. Shows a loading spinner while fetching and an empty state when there's nothing to show.
- **Add Task (`/add`)** — form to create a task. Title is required; description must be at least 20 characters, with a live character counter and inline error messages.

## Bonus

- **Dark mode toggle** in the navbar, persisted to `localStorage` and respecting the OS preference on first load.
- Fully responsive layout (cards reflow to a single column on small screens).

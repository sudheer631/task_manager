# Task Manager

A full-stack task management app: React frontend + Node/Express REST API + MongoDB.

```
project-root/
├─ frontend/   React + Vite + React Router + Axios
└─ backend/    Node.js + Express + MongoDB (Mongoose)
```

## Quick start

You need Node.js 18+ and a MongoDB instance (local or Atlas).

**1. Backend**
```bash
cd backend
npm install
cp .env.example .env      # edit MONGO_URI if needed
npm run dev                # http://localhost:5000
```

**2. Frontend** (in a second terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev                # http://localhost:5173
```

Open `http://localhost:5173` in your browser.

## Features

- **Dashboard** — view all tasks as ticket-style cards (title, description, status, created date), mark a task complete, delete a task, filter by status.
- **Add Task** — form with required title and a 20-character-minimum description, with inline validation and a live character counter.
- **Loading & empty states** — spinner while fetching, friendly empty state when there are no tasks (or none match the active filter).
- **Dark mode** — toggle in the navbar, remembered across visits.
- **Responsive** — usable down to mobile widths.

## REST API

| Method | Endpoint     | Description                       |
|--------|--------------|------------------------------------|
| GET    | `/tasks`     | List tasks (optional `?status=`)   |
| POST   | `/tasks`     | Create a task                      |
| PUT    | `/tasks/:id` | Update a task (e.g. its status)    |
| DELETE | `/tasks/:id` | Delete a task                      |

See `backend/README.md` for full request/response details and `frontend/README.md` for the component breakdown.

## Notes on what was verified

- Frontend builds cleanly (`vite build`) and passes ESLint.
- Backend controller logic (validation, filtering, update, delete, 404 handling) was exercised against an in-memory mock of the data layer to confirm correct status codes and responses, since this sandbox can't run a live MongoDB server. Point it at a real MongoDB instance and it will work the same way — the controllers only use standard Mongoose model methods (`find`, `create`, `findById`, `findByIdAndDelete`).

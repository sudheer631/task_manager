# Task Manager — Backend

REST API built with **Node.js + Express + MongoDB (Mongoose)**.

## Folder structure

```
backend/
├─ config/
│  └─ db.js              # MongoDB connection
├─ controllers/
│  └─ taskController.js  # Business logic for each endpoint
├─ models/
│  └─ Task.js             # Mongoose schema
├─ routes/
│  └─ taskRoutes.js       # /tasks routes
├─ server.js               # App entry point
└─ .env.example
```

## Setup

1. Make sure MongoDB is running locally (or have an Atlas connection string).
2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Copy the env file and edit if needed:
   ```bash
   cp .env.example .env
   ```
4. Start the server:
   ```bash
   npm run dev     # with nodemon, auto-restarts
   # or
   npm start
   ```

The API runs at `http://localhost:5000` by default.

## Database

**Task** collection (`tasks`):

| Field        | Type      | Notes                                      |
|--------------|-----------|---------------------------------------------|
| `_id`        | ObjectId  | returned to the client as `id`              |
| `title`      | String    | required                                    |
| `description`| String   | required, min 20 characters                 |
| `status`     | String    | `Pending` \| `In Progress` \| `Completed`   |
| `created_at` | Date      | set automatically on creation               |
| `updated_at` | Date      | set automatically on update                 |

## API Reference

### `GET /tasks`
Returns all tasks. Supports optional filtering:
```
GET /tasks?status=Pending
GET /tasks?status=In Progress
GET /tasks?status=Completed
GET /tasks?status=All
```

### `POST /tasks`
Creates a task.
```json
{
  "title": "Build Login Page",
  "description": "Create a responsive login page",
  "status": "Pending"
}
```
Validation: `title` is required; `description` must be at least 20 characters.

### `PUT /tasks/:id`
Updates a task (commonly its status).
```json
{ "status": "Completed" }
```

### `DELETE /tasks/:id`
Deletes a task by id.

## Notes
- CORS is open to the origin(s) set in `CORS_ORIGIN` (comma-separated), defaulting to allow all origins for easy local development.
- All responses are JSON. Errors return `{ "message": "..." }` with an appropriate HTTP status code.

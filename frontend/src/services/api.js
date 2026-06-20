import axios from "axios";

// Base URL for the backend API. Override at build time with
// VITE_API_URL if the backend isn't running on localhost:5000.
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

/**
 * Fetch all tasks. Pass a status ("Pending" | "In Progress" | "Completed")
 * to filter server-side, or omit/"All" to get everything.
 */
export const fetchTasks = async (status) => {
  const params = status && status !== "All" ? { status } : {};
  const { data } = await apiClient.get("/tasks", { params });
  return data;
};

/** Create a new task. */
export const createTask = async (task) => {
  const { data } = await apiClient.post("/tasks", task);
  return data;
};

/** Update a task (commonly just its status). */
export const updateTask = async (id, updates) => {
  const { data } = await apiClient.put(`/tasks/${id}`, updates);
  return data;
};

/** Delete a task by id. */
export const deleteTask = async (id) => {
  const { data } = await apiClient.delete(`/tasks/${id}`);
  return data;
};

export default apiClient;

const Task = require("../models/Task");

/**
 * GET /tasks
 * Returns all tasks, optionally filtered by status via ?status=Pending
 */
const getTasks = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    const tasks = await Task.find(filter).sort({ created_at: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch tasks", error: error.message });
  }
};

/**
 * POST /tasks
 * Creates a new task. Title is required, description must be >= 20 chars.
 */
const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    if (!description || description.trim().length < 20) {
      return res
        .status(400)
        .json({ message: "Description must be at least 20 characters long" });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description.trim(),
      status: status || "Pending",
    });

    return res.status(201).json(task);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Failed to create task", error: error.message });
  }
};

/**
 * PUT /tasks/:id
 * Updates a task's status (e.g. mark as Completed).
 */
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, title, description } = req.body;

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (status) task.status = status;
    if (title) task.title = title.trim();
    if (description) {
      if (description.trim().length < 20) {
        return res
          .status(400)
          .json({ message: "Description must be at least 20 characters long" });
      }
      task.description = description.trim();
    }

    await task.save();
    return res.status(200).json(task);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid task id" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Failed to update task", error: error.message });
  }
};

/**
 * DELETE /tasks/:id
 * Removes a task.
 */
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ message: "Task deleted", id });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid task id" });
    }
    return res.status(500).json({ message: "Failed to delete task", error: error.message });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };

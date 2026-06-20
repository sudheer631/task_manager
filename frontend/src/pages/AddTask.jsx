import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTask } from "../services/api";

const MIN_DESCRIPTION_LENGTH = 20;

const initialForm = {
  title: "",
  description: "",
  status: "Pending",
};

export default function AddTask() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const validate = (values) => {
    const nextErrors = {};

    if (!values.title.trim()) {
      nextErrors.title = "Title is required.";
    }

    const descLength = values.description.trim().length;
    if (descLength === 0) {
      nextErrors.description = "Description is required.";
    } else if (descLength < MIN_DESCRIPTION_LENGTH) {
      nextErrors.description = `Description needs at least ${MIN_DESCRIPTION_LENGTH} characters (${descLength}/${MIN_DESCRIPTION_LENGTH}).`;
    }

    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError("");

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await createTask({
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status,
      });
      navigate("/", { state: { created: true } });
    } catch (err) {
      setServerError(
        err?.response?.data?.message || "Couldn't create the task. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const descLength = form.description.trim().length;

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>File a new task</h1>
          <p className="page-sub">Fill out the ticket below to add it to the board.</p>
        </div>
      </div>

      {serverError && <div className="banner-error">{serverError}</div>}

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <span className="form-eyebrow mono">New Ticket</span>

        <div className={`field${errors.title ? " has-error" : ""}`}>
          <label htmlFor="title">Task title</label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Build Login Page"
            value={form.title}
            onChange={handleChange("title")}
            disabled={submitting}
          />
          {errors.title && <p className="field-error">{errors.title}</p>}
        </div>

        <div className={`field${errors.description ? " has-error" : ""}`}>
          <label htmlFor="description">
            Description
            <span className="hint">{descLength}/{MIN_DESCRIPTION_LENGTH} min</span>
          </label>
          <textarea
            id="description"
            placeholder="Describe what needs to be done (at least 20 characters)…"
            value={form.description}
            onChange={handleChange("description")}
            disabled={submitting}
          />
          {errors.description && <p className="field-error">{errors.description}</p>}
        </div>

        <div className="field">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={form.status}
            onChange={handleChange("status")}
            disabled={submitting}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Filing…" : "Add Task"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/")}
            disabled={submitting}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

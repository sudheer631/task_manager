const STATUS_CLASS = {
  Pending: "status-pending",
  "In Progress": "status-progress",
  Completed: "status-completed",
};

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function shortId(id) {
  if (!id) return "#0000";
  return `#${String(id).slice(-4).toUpperCase()}`;
}

export default function TaskCard({ task, onComplete, onDelete, busy }) {
  const isCompleted = task.status === "Completed";

  return (
    <article className={`ticket${isCompleted ? " is-completed" : ""}`}>
      <div className="ticket-stub" aria-hidden="true" />
      <div className="ticket-body">
        <div className="ticket-top">
          <span className="ticket-id">{shortId(task.id)}</span>
          <span className={`status-stamp ${STATUS_CLASS[task.status] || "status-pending"}`}>
            {task.status}
          </span>
        </div>

        <h3 className={`ticket-title${isCompleted ? " is-done" : ""}`}>{task.title}</h3>
        <p className="ticket-desc">{task.description}</p>

        <div className="ticket-footer">
          <span className="ticket-date">Filed {formatDate(task.created_at)}</span>
          <div className="ticket-actions">
            <button
              type="button"
              className="icon-btn complete"
              onClick={() => onComplete(task)}
              disabled={busy || isCompleted}
              aria-label={isCompleted ? "Already completed" : "Mark as completed"}
              title={isCompleted ? "Already completed" : "Mark as completed"}
            >
              ✓
            </button>
            <button
              type="button"
              className="icon-btn delete"
              onClick={() => onDelete(task)}
              disabled={busy}
              aria-label="Delete task"
              title="Delete task"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

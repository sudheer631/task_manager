import { Link } from "react-router-dom";

export default function EmptyState({ filtered = false }) {
  return (
    <div className="empty-state">
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <rect x="4" y="14" width="48" height="28" rx="6" stroke="currentColor" strokeWidth="2" />
        <circle cx="4" cy="28" r="4" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
        <circle cx="52" cy="28" r="4" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
        <path d="M16 28h24" stroke="currentColor" strokeWidth="2" strokeDasharray="2 4" strokeLinecap="round" />
      </svg>
      {filtered ? (
        <>
          <h3>No tickets match this filter</h3>
          <p>Try a different status, or clear the filter to see every task.</p>
        </>
      ) : (
        <>
          <h3>The queue is empty</h3>
          <p>Nothing's been filed yet. Add the first task to get the board moving.</p>
          <Link to="/add" className="btn btn-primary">
            + Add Task
          </Link>
        </>
      )}
    </div>
  );
}

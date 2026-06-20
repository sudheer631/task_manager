export default function Loader({ label = "Loading tasks…" }) {
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <div className="spinner" />
      <span className="mono">{label}</span>
    </div>
  );
}

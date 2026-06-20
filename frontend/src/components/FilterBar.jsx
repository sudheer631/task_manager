const FILTERS = ["All", "Pending", "In Progress", "Completed"];

export default function FilterBar({ active, onChange }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks by status">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          className={`filter-pill${active === filter ? " active" : ""}`}
          onClick={() => onChange(filter)}
          aria-pressed={active === filter}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

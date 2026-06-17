export default function FilterBar({ filters, setFilters, categories }) {
  const clear = () => setFilters({ category: "", startDate: "", endDate: "" });
  const hasFilter = filters.category || filters.startDate || filters.endDate;

  return (
    <div className="filter-bar">
      <select
        value={filters.category}
        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <input
        type="date"
        value={filters.startDate}
        onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
      />
      <input
        type="date"
        value={filters.endDate}
        onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
      />
      {hasFilter && (
        <button className="btn-clear" onClick={clear}>
          ✕ Clear
        </button>
      )}
    </div>
  );
}

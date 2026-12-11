import { Search, SlidersHorizontal, X } from "lucide-react";

const categories = ["Food", "Rent", "Travel", "Bills", "Salary", "Entertainment", "Other"];

export default function FilterBar({ filters, onChange, onClear, hasFilters }) {
  return (
    <div className="filter-bar">
      <label className="search-field">
        <Search size={17} />
        <input
          value={filters.search}
          onChange={(event) => onChange("search", event.target.value)}
          placeholder="Search transactions..."
          aria-label="Search transactions"
        />
        {filters.search && (
          <button type="button" onClick={() => onChange("search", "")} aria-label="Clear search">
            <X size={15} />
          </button>
        )}
      </label>
      <div className="filter-select">
        <SlidersHorizontal size={15} />
        <select value={filters.type} onChange={(event) => onChange("type", event.target.value)} aria-label="Filter by type">
          <option value="">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <div className="filter-select">
        <select value={filters.category} onChange={(event) => onChange("category", event.target.value)} aria-label="Filter by category">
          <option value="">All categories</option>
          {categories.map((category) => <option key={category}>{category}</option>)}
        </select>
      </div>
      <label className="filter-select">
        <input
          type="month"
          value={filters.month}
          onChange={(event) => onChange("month", event.target.value)}
          aria-label="Filter by month"
        />
      </label>
      {hasFilters && (
        <button type="button" className="clear-filters" onClick={onClear}>Clear filters</button>
      )}
    </div>
  );
}

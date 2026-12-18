import { STATUSES } from '../constants.js';

export default function FilterBar({ status, search, onStatusChange, onSearchChange }) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search company or role"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
        <option value="">All statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}

import { STATUSES } from '../constants.js';

export default function StatsBar({ stats }) {
  if (!stats) return null;
  return (
    <div className="stats">
      <div className="stat">
        <strong>{stats.total}</strong>
        <span>Total</span>
      </div>
      {STATUSES.map((s) => (
        <div className={`stat status-${s}`} key={s}>
          <strong>{stats.byStatus[s]}</strong>
          <span>{s}</span>
        </div>
      ))}
    </div>
  );
}

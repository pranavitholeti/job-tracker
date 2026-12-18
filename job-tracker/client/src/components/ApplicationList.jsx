import { STATUSES } from '../constants.js';

const formatDate = (iso) => (iso ? new Date(iso).toLocaleDateString() : '-');

export default function ApplicationList({ applications, onStatusChange, onEdit, onDelete }) {
  if (applications.length === 0) {
    return <p className="empty">No applications found. Add one to get started.</p>;
  }

  return (
    <ul className="list">
      {applications.map((app) => (
        <li className="card item" key={app._id}>
          <div className="item-main">
            <h3>{app.role}</h3>
            <p className="company">
              {app.jobUrl ? (
                <a href={app.jobUrl} target="_blank" rel="noreferrer">
                  {app.company}
                </a>
              ) : (
                app.company
              )}{' '}
              · applied {formatDate(app.appliedOn)}
            </p>
            {app.notes && <p className="notes">{app.notes}</p>}
          </div>
          <div className="item-side">
            <select
              className={`badge status-${app.status}`}
              value={app.status}
              onChange={(e) => onStatusChange(app, e.target.value)}
              aria-label={`Status for ${app.company}`}
            >
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <button className="secondary" onClick={() => onEdit(app)}>
              Edit
            </button>
            <button className="danger" onClick={() => onDelete(app)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

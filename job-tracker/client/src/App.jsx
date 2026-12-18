import { useCallback, useEffect, useState } from 'react';
import * as api from './api/applications.js';
import ApplicationForm from './components/ApplicationForm.jsx';
import ApplicationList from './components/ApplicationList.jsx';
import FilterBar from './components/FilterBar.jsx';
import StatsBar from './components/StatsBar.jsx';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    try {
      const [list, summary] = await Promise.all([
        api.getApplications({ status, q: search.trim() }),
        api.getStats(),
      ]);
      setApplications(list);
      setStats(summary);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [status, search]);

  // Wait briefly after typing so we don't hit the API on every keystroke.
  useEffect(() => {
    const timer = setTimeout(refresh, 250);
    return () => clearTimeout(timer);
  }, [refresh]);

  const handleSubmit = async (values) => {
    const payload = { ...values, jobUrl: values.jobUrl.trim() || undefined };
    if (editing) {
      await api.updateApplication(editing._id, payload);
      setEditing(null);
    } else {
      await api.createApplication(payload);
    }
    await refresh();
  };

  const handleStatusChange = async (app, newStatus) => {
    try {
      await api.updateApplication(app._id, { status: newStatus });
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (app) => {
    if (!window.confirm(`Delete ${app.role} at ${app.company}?`)) return;
    try {
      await api.deleteApplication(app._id);
      if (editing?._id === app._id) setEditing(null);
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Job Application Tracker</h1>
        <p>Keep every application, interview and offer in one place.</p>
      </header>

      <StatsBar stats={stats} />
      {error && <div className="banner">{error}</div>}

      <div className="layout">
        <ApplicationForm editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />
        <section>
          <FilterBar
            status={status}
            search={search}
            onStatusChange={setStatus}
            onSearchChange={setSearch}
          />
          {loading ? (
            <p className="empty">Loading...</p>
          ) : (
            <ApplicationList
              applications={applications}
              onStatusChange={handleStatusChange}
              onEdit={setEditing}
              onDelete={handleDelete}
            />
          )}
        </section>
      </div>
    </div>
  );
}

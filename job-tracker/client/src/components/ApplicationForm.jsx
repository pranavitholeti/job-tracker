import { useEffect, useState } from 'react';
import { STATUSES } from '../constants.js';

const emptyForm = {
  company: '',
  role: '',
  status: 'Applied',
  appliedOn: new Date().toISOString().slice(0, 10),
  jobUrl: '',
  notes: '',
};

// Convert a saved application into the shape the form inputs expect.
const toFormValues = (app) => ({
  company: app.company,
  role: app.role,
  status: app.status,
  appliedOn: app.appliedOn ? app.appliedOn.slice(0, 10) : '',
  jobUrl: app.jobUrl || '',
  notes: app.notes || '',
});

export default function ApplicationForm({ editing, onSubmit, onCancel }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setValues(editing ? toFormValues(editing) : emptyForm);
    setErrors([]);
  }, [editing]);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const problems = [];
    if (!values.company.trim()) problems.push('Company is required');
    if (!values.role.trim()) problems.push('Role is required');
    if (problems.length) return setErrors(problems);

    setSaving(true);
    try {
      await onSubmit(values);
      if (!editing) setValues({ ...emptyForm });
      setErrors([]);
    } catch (err) {
      // Prefer the server's per-field messages when it sent them.
      setErrors(err.details?.length ? err.details : [err.message]);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>{editing ? 'Edit application' : 'Add application'}</h2>

      {errors.length > 0 && (
        <ul className="errors">
          {errors.map((msg) => (
            <li key={msg}>{msg}</li>
          ))}
        </ul>
      )}

      <label>
        Company
        <input name="company" value={values.company} onChange={handleChange} maxLength={100} />
      </label>
      <label>
        Role
        <input name="role" value={values.role} onChange={handleChange} maxLength={100} />
      </label>
      <div className="row">
        <label>
          Status
          <select name="status" value={values.status} onChange={handleChange}>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Applied on
          <input type="date" name="appliedOn" value={values.appliedOn} onChange={handleChange} />
        </label>
      </div>
      <label>
        Job URL
        <input name="jobUrl" placeholder="https://..." value={values.jobUrl} onChange={handleChange} />
      </label>
      <label>
        Notes
        <textarea name="notes" rows="3" value={values.notes} onChange={handleChange} maxLength={1000} />
      </label>

      <div className="actions">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : editing ? 'Save changes' : 'Add'}
        </button>
        {editing && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

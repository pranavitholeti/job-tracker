const BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || 'Something went wrong');
    error.details = data.errors || [];
    throw error;
  }
  return data;
}

export const getApplications = ({ status, q } = {}) => {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  if (q) params.set('q', q);
  const query = params.toString();
  return request(`/applications${query ? `?${query}` : ''}`);
};

export const getStats = () => request('/applications/stats');
export const createApplication = (body) =>
  request('/applications', { method: 'POST', body: JSON.stringify(body) });
export const updateApplication = (id, body) =>
  request(`/applications/${id}`, { method: 'PUT', body: JSON.stringify(body) });
export const deleteApplication = (id) => request(`/applications/${id}`, { method: 'DELETE' });

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export async function apiFetch(path: string, options?: RequestInit) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

export const api = {
  getColleges: (params?: Record<string, string>) => {
    const qs = params ? '?' + new URLSearchParams(params).toString() : '';
    return apiFetch(`/colleges${qs}`);
  },
  getCollege: (id: string | number) => apiFetch(`/colleges/${id}`),
  getFilters: () => apiFetch('/colleges/filters'),
  compareColleges: (ids: number[]) => apiFetch('/compare', { method: 'POST', body: JSON.stringify({ ids }) }),
  predict: (exam: string, rank: number, category: string) => apiFetch('/predict', { method: 'POST', body: JSON.stringify({ exam, rank, category }) }),
  getPredictorOptions: () => apiFetch('/predict/options'),
};

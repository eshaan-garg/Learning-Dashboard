import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export function useApi(endpoint, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get(endpoint, { params: options.params });
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  }, [endpoint, JSON.stringify(options.params)]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

export async function createLearning(data) {
  const res = await api.post('/learnings', data);
  return res.data;
}

export async function updateLearning(id, data) {
  const res = await api.put(`/learnings/${id}`, data);
  return res.data;
}

export async function deleteLearning(id) {
  const res = await api.delete(`/learnings/${id}`);
  return res.data;
}

export async function updateProficiency(id, proficiency, targetProficiency) {
  const res = await api.put(`/skills/${id}/proficiency`, {
    proficiency,
    target_proficiency: targetProficiency,
  });
  return res.data;
}

export async function updateProjectStatus(id, status) {
  const res = await api.put(`/projects/${id}/status`, { status });
  return res.data;
}

export default api;

import api from './axios';

export const sessionAPI = {
  createSession: (data) => api.post('/sessions', data),
  getSessions: (page = 1, limit = 10) => api.get(`/sessions?page=${page}&limit=${limit}`),
  getSession: (id) => api.get(`/sessions/${id}`),
  deleteSession: (id) => api.delete(`/sessions/${id}`),
  getSessionStats: () => api.get('/sessions/stats/summary'),
};

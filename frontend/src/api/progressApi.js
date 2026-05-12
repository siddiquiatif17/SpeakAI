import api from './axios';

export const progressAPI = {
  getProgress: () => api.get('/progress'),
  getStats: () => api.get('/progress/stats'),
  getAchievements: () => api.get('/progress/achievements'),
};

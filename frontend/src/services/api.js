import axios from 'axios';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authApi = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  googleSession: (sessionId) => api.post('/auth/google/session', { sessionId }),
};

export const userApi = {
  getMe: () => api.get('/users/me'),
  updateProfile: (data) => api.put('/users/profile', data),
};

export const exerciseApi = {
  getPublic: () => api.get('/exercises/public'),
  getAll: () => api.get('/exercises'),
  getById: (id) => api.get(`/exercises/${id}`),
  getByCategory: (cat) => api.get(`/exercises/category/${cat}`),
  getByMuscle: (m) => api.get(`/exercises/muscle/${m}`),
  getCustom: () => api.get('/exercises/custom'),
  create: (data) => api.post('/exercises', data),
  update: (id, data) => api.put(`/exercises/${id}`, data),
};

export const workoutApi = {
  getAll: () => api.get('/workouts'),
  getById: (id) => api.get(`/workouts/${id}`),
  getByDateRange: (s, e) => api.get(`/workouts/range?startDate=${s}&endDate=${e}`),
  create: (data) => api.post('/workouts', data),
  update: (id, data) => api.put(`/workouts/${id}`, data),
  delete: (id) => api.delete(`/workouts/${id}`),
};

export const statsApi = {
  getDashboard: () => api.get('/stats/dashboard'),
  getCalendar: (year, month) => api.get(`/stats/calendar?year=${year}&month=${month}`),
};

export const prApi = {
  getAll: () => api.get('/personal-records'),
  getByExercise: (id) => api.get(`/personal-records/exercise/${id}`),
};

export const templateApi = {
  getAll: () => api.get('/templates'),
  getById: (id) => api.get(`/templates/${id}`),
  create: (data) => api.post('/templates', data),
  update: (id, data) => api.put(`/templates/${id}`, data),
  delete: (id) => api.delete(`/templates/${id}`),
  use: (id) => api.post(`/templates/${id}/use`),
};

export const streakApi = {
  getData: () => api.get('/streaks'),
  getBadges: () => api.get('/streaks/badges'),
};

export const adminApi = {
  getUsers: () => api.get('/admin/users'),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  toggleUser: (id, enabled) => api.put(`/admin/users/${id}/status`, { enabled }),
  createExercise: (data) => api.post('/admin/exercises', data),
  updateExercise: (id, data) => api.put(`/admin/exercises/${id}`, data),
  deleteExercise: (id) => api.delete(`/admin/exercises/${id}`),
  getStats: () => api.get('/admin/stats'),
};

export default api;

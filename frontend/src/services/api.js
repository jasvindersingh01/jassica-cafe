import axios from 'axios';

const getBaseUrl = () => {
  // If explicitly specified in environment
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL.replace(/\/+$/, '');
  }
  // In production (Vercel deployment), point directly to Render backend
  if (import.meta.env.PROD) {
    return 'https://jassica-cafe.onrender.com/api';
  }
  // In local development, use Vite proxy /api
  return '/api';
};

const API_BASE = getBaseUrl();

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Attach admin token if stored
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('jassica_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Reservations API
export const reservationService = {
  getAvailableSlots: (date, guests) => api.get(`/reservations/available-slots?date=${date}&guests=${guests}`),
  createReservation: (data) => api.post('/reservations', data),
  lookupReservation: (bookingId) => api.get(`/reservations/lookup/${bookingId}`),
  cancelReservation: (bookingId, customerEmail) => api.post(`/reservations/cancel/${bookingId}`, { customerEmail })
};

// Menu API
export const menuService = {
  getMenuItems: (params) => api.get('/menu', { params }),
  getMenuItem: (id) => api.get(`/menu/${id}`),
  createMenuItem: (data) => api.post('/menu', data),
  updateMenuItem: (id, data) => api.put(`/menu/${id}`, data),
  deleteMenuItem: (id) => api.delete(`/menu/${id}`)
};

// Admin API
export const adminService = {
  login: (credentials) => api.post('/admin/login', credentials),
  getStats: () => api.get('/admin/stats'),
  getReservations: (params) => api.get('/admin/reservations', { params }),
  updateReservationStatus: (id, status) => api.put(`/admin/reservations/${id}/status`, { status }),
  getTables: () => api.get('/admin/tables'),
  createTable: (data) => api.post('/admin/tables', data),
  updateTable: (id, data) => api.put(`/admin/tables/${id}`, data),
  deleteTable: (id) => api.delete(`/admin/tables/${id}`),
  getSettings: () => api.get('/admin/settings'),
  updateSettings: (data) => api.put('/admin/settings', data),
  getContactMessages: () => api.get('/contact'),
  markContactRead: (id) => api.put(`/contact/${id}/read`)
};

// Contact API
export const contactService = {
  sendMessage: (data) => api.post('/contact', data)
};

export default api;

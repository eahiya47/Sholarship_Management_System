import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080',
});

API.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem('token');
    // Don't add auth header for endpoints in /auth
    if (token && !req.url.includes('/auth')) {
      req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle 401/403 globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        // Auto logout if unauthorized (e.g. token expired)
        localStorage.removeItem('token');
        window.location.href = '/login';
      } else if (error.response.status === 403) {
        // Redirect to not found/access denied or show toast (logic handled in UI usually, but good fallback here)
      }
    }
    return Promise.reject(error);
  }
);

export default API;
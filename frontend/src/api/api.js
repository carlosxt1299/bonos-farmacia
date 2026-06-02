import axios from 'axios';

// En desarrollo usamos localhost, en producción la URL del dominio
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8005';

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor para añadir el token automáticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
export { API_URL };

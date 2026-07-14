import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:5050/api', timeout: 10000 });
api.interceptors.request.use((config) => { const token = sessionStorage.getItem('devcontext_token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
api.interceptors.response.use((response) => response, (error) => { if (error.response?.status === 401) { sessionStorage.removeItem('devcontext_token'); window.dispatchEvent(new Event('auth-expired')); } return Promise.reject(error); });
export const errorMessage = (error) => error.response?.data?.errors?.[0]?.message || error.response?.data?.message || 'Something went wrong. Please try again.';
export default api;

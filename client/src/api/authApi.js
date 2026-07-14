import api from './axiosInstance';
export const registerUser = (data) => api.post('/auth/register', data).then((r) => r.data.data);
export const loginUser = (data) => api.post('/auth/login', data).then((r) => r.data.data);
export const getCurrentUser = () => api.get('/auth/me').then((r) => r.data.data);

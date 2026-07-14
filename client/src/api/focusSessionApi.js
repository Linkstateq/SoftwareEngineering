import api from './axiosInstance';
export const getFocusSessions = () => api.get('/focus-sessions').then((r) => r.data.data);
export const getTaskFocusSessions = (taskId) => api.get(`/focus-sessions/task/${taskId}`).then((r) => r.data.data);
export const createFocusSession = (data) => api.post('/focus-sessions', data).then((r) => r.data.data);

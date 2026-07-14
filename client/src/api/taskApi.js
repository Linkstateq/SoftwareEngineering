import api from './axiosInstance';
export const getTasks = (params = {}) => {
  const nonEmptyParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== '' && value !== null && value !== undefined),
  );
  return api.get('/tasks', { params: nonEmptyParams }).then((r) => r.data.data);
};
export const getTask = (id) => api.get(`/tasks/${id}`).then((r) => r.data.data);
export const createTask = (data) => api.post('/tasks', data).then((r) => r.data.data);
export const updateTask = (id, data) => api.put(`/tasks/${id}`, data).then((r) => r.data.data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`).then((r) => r.data.data);
export const updateTaskStatus = (id, status) => api.patch(`/tasks/${id}/status`, { status }).then((r) => r.data.data);
export const updateTaskContext = (id, data) => api.patch(`/tasks/${id}/context`, data).then((r) => r.data.data);

import * as service from '../services/taskService.js';

export const list = async (req, res) => res.json({ success: true, message: 'Tasks retrieved', data: await service.listTasks(req.user._id, req.query) });
export const create = async (req, res) => res.status(201).json({ success: true, message: 'Task created successfully', data: await service.createTask(req.user._id, req.body) });
export const get = async (req, res) => res.json({ success: true, message: 'Task retrieved', data: await service.getTask(req.user._id, req.params.id) });
export const update = async (req, res) => res.json({ success: true, message: 'Task updated successfully', data: await service.updateTask(req.user._id, req.params.id, req.body) });
export const remove = async (req, res) => res.json({ success: true, message: 'Task deleted successfully', data: await service.deleteTask(req.user._id, req.params.id) });
export const status = async (req, res) => res.json({ success: true, message: 'Task status updated', data: await service.updateStatus(req.user._id, req.params.id, req.body.status) });
export const context = async (req, res) => res.json({ success: true, message: 'Context snapshot saved', data: await service.updateContext(req.user._id, req.params.id, req.body) });

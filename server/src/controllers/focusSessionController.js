import * as service from '../services/focusSessionService.js';

export const list = async (req, res) => res.json({ success: true, message: 'Focus sessions retrieved', data: await service.listSessions(req.user._id) });
export const forTask = async (req, res) => res.json({ success: true, message: 'Task focus sessions retrieved', data: await service.listTaskSessions(req.user._id, req.params.taskId) });
export const create = async (req, res) => res.status(201).json({ success: true, message: 'Focus session saved', data: await service.createSession(req.user._id, req.body) });

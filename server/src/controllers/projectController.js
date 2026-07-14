import * as service from '../services/projectService.js';

export const list = async (req, res) => res.json({ success: true, message: 'Projects retrieved', data: await service.listProjects(req.user._id) });
export const create = async (req, res) => res.status(201).json({ success: true, message: 'Project created successfully', data: await service.createProject(req.user._id, req.body) });
export const get = async (req, res) => res.json({ success: true, message: 'Project retrieved', data: await service.getProject(req.user._id, req.params.id) });
export const update = async (req, res) => res.json({ success: true, message: 'Project updated successfully', data: await service.updateProject(req.user._id, req.params.id, req.body) });
export const remove = async (req, res) => res.json({ success: true, message: 'Project deleted successfully', data: await service.deleteProject(req.user._id, req.params.id) });

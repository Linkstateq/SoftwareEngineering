import * as authService from '../services/authService.js';

export const register = async (req, res) => res.status(201).json({ success: true, message: 'Registration successful', data: await authService.register(req.body) });
export const login = async (req, res) => res.json({ success: true, message: 'Login successful', data: await authService.login(req.body) });
export const me = async (req, res) => res.json({ success: true, message: 'Current user retrieved', data: await authService.getCurrentUser(req.user.id) });

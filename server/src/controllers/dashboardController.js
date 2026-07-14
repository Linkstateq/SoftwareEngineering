import { getSummary } from '../services/dashboardService.js';

export const summary = async (req, res) => res.json({ success: true, message: 'Dashboard summary retrieved', data: await getSummary(req.user._id) });

import Task from '../models/Task.js';
import FocusSession from '../models/FocusSession.js';

export const getSummary = async (owner) => {
  const now = new Date();
  const dueSoonBoundary = new Date(now.getTime() + 7 * 86400000);
  const [statusCounts, focusTotals, overdue, dueSoon, recentTasks] = await Promise.all([
    Task.aggregate([{ $match: { owner } }, { $group: { _id: '$status', count: { $sum: 1 } } }]),
    FocusSession.aggregate([{ $match: { owner } }, { $group: { _id: null, minutes: { $sum: '$durationMinutes' } } }]),
    Task.countDocuments({ owner, dueDate: { $lt: now }, status: { $ne: 'Completed' } }),
    Task.find({ owner, dueDate: { $gte: now, $lte: dueSoonBoundary }, status: { $ne: 'Completed' } }).sort({ dueDate: 1 }).limit(5).lean(),
    Task.find({ owner }).sort({ updatedAt: -1 }).limit(5).lean(),
  ]);
  const counts = Object.fromEntries(statusCounts.map(({ _id, count }) => [_id, count]));
  return { totalTasks: Object.values(counts).reduce((sum, count) => sum + count, 0), counts: { Backlog: 0, 'To Do': 0, 'In Progress': 0, Blocked: 0, Completed: 0, ...counts }, overdue, totalFocusMinutes: focusTotals[0]?.minutes || 0, dueSoon, recentTasks };
};

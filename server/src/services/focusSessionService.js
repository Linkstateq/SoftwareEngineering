import mongoose from 'mongoose';
import FocusSession from '../models/FocusSession.js';
import Task from '../models/Task.js';
import { ApiError } from '../utils/apiError.js';

export const listSessions = (owner) => FocusSession.find({ owner }).populate('task', 'title').sort({ startedAt: -1 });

export const listTaskSessions = async (owner, taskId) => {
  if (!(await Task.exists({ _id: taskId, owner }))) throw new ApiError(404, 'Task not found');
  return FocusSession.find({ owner, task: taskId }).sort({ startedAt: -1 });
};

export const createSession = async (owner, data) => {
  const task = await Task.findOne({ _id: data.task, owner });
  if (!task) throw new ApiError(404, 'Task not found');
  const session = new FocusSession({ ...data, owner });
  const dbSession = await mongoose.startSession();
  try {
    await dbSession.withTransaction(async () => {
      await session.save({ session: dbSession });
      await Task.updateOne({ _id: task._id, owner }, { $inc: { actualMinutes: data.durationMinutes }, $push: { activityHistory: { action: 'Focus session recorded', details: `${data.durationMinutes} minute(s) added` } } }, { session: dbSession });
    });
  } catch (error) {
    if (error.message?.includes('Transaction numbers are only allowed')) {
      await session.save();
      await Task.updateOne({ _id: task._id, owner }, { $inc: { actualMinutes: data.durationMinutes }, $push: { activityHistory: { action: 'Focus session recorded', details: `${data.durationMinutes} minute(s) added` } } });
    } else throw error;
  } finally { await dbSession.endSession(); }
  return session;
};

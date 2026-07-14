import mongoose from 'mongoose';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import FocusSession from '../models/FocusSession.js';
import { ApiError } from '../utils/apiError.js';

const priorities = { Low: 1, Medium: 2, High: 3, Critical: 4 };
const verifyProject = async (owner, project) => {
  if (project && !(await Project.exists({ _id: project, owner }))) throw new ApiError(404, 'Project not found');
};

export const listTasks = async (owner, query) => {
  const filter = { owner };
  if (query.search) filter.$or = ['title', 'description'].map((key) => ({ [key]: { $regex: query.search, $options: 'i' } }));
  ['project', 'status', 'priority'].forEach((key) => { if (query[key]) filter[key] = query[key]; });
  const direction = query.order === 'asc' ? 1 : -1;
  const sortField = { creationDate: 'createdAt', dueDate: 'dueDate' }[query.sort] || (query.sort === 'priority' ? null : 'createdAt');
  const tasks = await Task.find(filter).populate('project', 'name status').sort(sortField ? { [sortField]: direction } : { createdAt: -1 }).lean();
  if (query.sort === 'priority') tasks.sort((a, b) => (priorities[a.priority] - priorities[b.priority]) * direction);
  return tasks;
};

export const createTask = async (owner, data) => {
  await verifyProject(owner, data.project);
  return Task.create({ ...data, project: data.project || null, owner, activityHistory: [{ action: 'Task created', details: 'Task added to workspace' }] });
};

export const getTask = async (owner, id) => {
  const task = await Task.findOne({ _id: id, owner }).populate('project', 'name status');
  if (!task) throw new ApiError(404, 'Task not found');
  return task;
};

export const updateTask = async (owner, id, data) => {
  await verifyProject(owner, data.project);
  const task = await Task.findOneAndUpdate({ _id: id, owner }, { ...data, project: data.project || null, $push: { activityHistory: { action: 'Task updated', details: 'Task details changed' } } }, { new: true, runValidators: true });
  if (!task) throw new ApiError(404, 'Task not found');
  return task;
};

export const deleteTask = async (owner, id) => {
  const task = await Task.findOneAndDelete({ _id: id, owner });
  if (!task) throw new ApiError(404, 'Task not found');
  await FocusSession.deleteMany({ owner, task: id });
  return task;
};

export const updateStatus = async (owner, id, status) => {
  const task = await Task.findOneAndUpdate({ _id: id, owner }, { status, $push: { activityHistory: { action: 'Status changed', details: `Moved to ${status}` } } }, { new: true, runValidators: true });
  if (!task) throw new ApiError(404, 'Task not found');
  return task;
};

export const updateContext = async (owner, id, context) => {
  const safeContext = Object.fromEntries(Object.entries(context).filter(([key]) => ['gitBranch', 'currentFile', 'currentModule', 'lastCompletedAction', 'nextAction', 'blocker', 'referenceUrl'].includes(key)));
  const task = await Task.findOneAndUpdate({ _id: id, owner }, { contextSnapshot: { ...safeContext, updatedAt: new Date() }, $push: { activityHistory: { action: 'Context updated', details: 'Development context snapshot saved' } } }, { new: true, runValidators: true });
  if (!task) throw new ApiError(404, 'Task not found');
  return task;
};

export const validObjectId = (value) => mongoose.isValidObjectId(value);

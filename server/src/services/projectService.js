import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { ApiError } from '../utils/apiError.js';

export const listProjects = async (owner) => {
  const projects = await Project.find({ owner }).sort({ updatedAt: -1 }).lean();
  const counts = await Task.aggregate([{ $match: { owner, project: { $ne: null } } }, { $group: { _id: '$project', count: { $sum: 1 } } }]);
  const countMap = new Map(counts.map((item) => [String(item._id), item.count]));
  return projects.map((project) => ({ ...project, taskCount: countMap.get(String(project._id)) || 0 }));
};

export const createProject = (owner, data) => Project.create({ ...data, owner });

export const getProject = async (owner, id) => {
  const project = await Project.findOne({ _id: id, owner }).lean();
  if (!project) throw new ApiError(404, 'Project not found');
  const taskCount = await Task.countDocuments({ owner, project: id });
  return { ...project, taskCount };
};

export const updateProject = async (owner, id, data) => {
  const project = await Project.findOneAndUpdate({ _id: id, owner }, data, { new: true, runValidators: true });
  if (!project) throw new ApiError(404, 'Project not found');
  return project;
};

export const deleteProject = async (owner, id) => {
  const project = await Project.findOneAndDelete({ _id: id, owner });
  if (!project) throw new ApiError(404, 'Project not found');
  await Task.updateMany({ owner, project: id }, { $set: { project: null }, $push: { activityHistory: { action: 'Project removed', details: 'The associated project was deleted' } } });
  return project;
};

import mongoose from 'mongoose';

const contextSchema = new mongoose.Schema({
  gitBranch: { type: String, trim: true, default: '' },
  currentFile: { type: String, trim: true, default: '' },
  currentModule: { type: String, trim: true, default: '' },
  lastCompletedAction: { type: String, trim: true, default: '' },
  nextAction: { type: String, trim: true, default: '' },
  blocker: { type: String, trim: true, default: '' },
  referenceUrl: { type: String, trim: true, default: '' },
  updatedAt: Date,
}, { _id: false });

const historySchema = new mongoose.Schema({
  action: { type: String, required: true },
  details: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
}, { _id: true });

const taskSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', default: null, index: true },
  title: { type: String, required: true, trim: true, maxlength: 150 },
  description: { type: String, trim: true, maxlength: 3000, default: '' },
  status: { type: String, enum: ['Backlog', 'To Do', 'In Progress', 'Blocked', 'Completed'], default: 'Backlog', index: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
  dueDate: { type: Date, default: null, index: true },
  tags: [{ type: String, trim: true }],
  estimatedMinutes: { type: Number, min: 0, default: 0 },
  actualMinutes: { type: Number, min: 0, default: 0 },
  contextSnapshot: { type: contextSchema, default: () => ({}) },
  activityHistory: { type: [historySchema], default: [] },
}, { timestamps: true });

taskSchema.index({ owner: 1, status: 1 });
taskSchema.index({ owner: 1, dueDate: 1 });

export default mongoose.model('Task', taskSchema);

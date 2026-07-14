import mongoose from 'mongoose';

const focusSessionSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  task: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
  startedAt: { type: Date, required: true },
  endedAt: { type: Date, required: true },
  durationMinutes: { type: Number, required: true, min: 1 },
  note: { type: String, trim: true, maxlength: 500, default: '' },
}, { timestamps: true });

focusSessionSchema.index({ owner: 1, task: 1, startedAt: -1 });

export default mongoose.model('FocusSession', focusSessionSchema);

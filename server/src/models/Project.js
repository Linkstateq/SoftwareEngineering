import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, trim: true, maxlength: 1000, default: '' },
  status: { type: String, enum: ['Active', 'Paused', 'Completed'], default: 'Active' },
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);

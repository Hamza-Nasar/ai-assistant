import mongoose from 'mongoose';

const TaskSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  emailId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Email',
    index: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: String,
  deadline: {
    type: Date,
    index: true,
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  },
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'completed'],
    default: 'pending',
  },
  confidence: Number,
  sourceEmail: String,
}, { timestamps: true });

export default mongoose.models.Task || mongoose.model('Task', TaskSchema);

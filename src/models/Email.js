import mongoose from 'mongoose';

const EmailSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  gmailMessageId: {
    type: String,
    required: true,
    unique: true,
  },
  threadId: String,
  subject: String,
  from: String,
  snippet: String,
  body: String,
  summary: String,
  importance: {
    type: Number,
    default: 0,
  },
  processed: {
    type: Boolean,
    default: false,
  },
  receivedAt: Date,
}, { timestamps: true });

export default mongoose.models.Email || mongoose.model('Email', EmailSchema);

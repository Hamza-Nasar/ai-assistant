import mongoose from 'mongoose';

const MeetingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  calendarEventId: {
    type: String,
    required: true,
    unique: true,
  },
  title: String,
  description: String,
  startTime: {
    type: Date,
    required: true,
    index: true,
  },
  endTime: Date,
  location: String,
  attendees: [String],
}, { timestamps: true });

export default mongoose.models.Meeting || mongoose.model('Meeting', MeetingSchema);

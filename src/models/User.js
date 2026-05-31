import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    required: true,
    unique: true,
  },
  googleId: String,
  image: String,
  password: {
    type: String,
    select: false, // Don't return password by default
  },
  accessToken: String,
  refreshToken: String,
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);

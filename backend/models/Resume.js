import mongoose from 'mongoose';
const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  rawText: { type: String, required: true },
  parsedSkills: [String],
  parsedExperience: [String],
  parsedEducation: [String],
  summary: String,
  fileUrl: { type: String, required: true },
}, { timestamps: true });
export default mongoose.model('Resume', resumeSchema);

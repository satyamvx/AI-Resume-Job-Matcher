import mongoose from 'mongoose';
const jobSchema = new mongoose.Schema({
  recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, maxlength: 8000 },
  requiredSkills: { type: [String], required: true, default: [] },
  experienceLevel: { type: String, enum: ['entry', 'mid', 'senior', 'lead'], required: true },
}, { timestamps: true });
export default mongoose.model('Job', jobSchema);

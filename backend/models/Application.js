import mongoose from 'mongoose';
const applicationSchema = new mongoose.Schema({
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  matchScore: { type: Number, required: true, min: 0, max: 100 },
  matchReason: { type: String, required: true },
  status: { type: String, enum: ['pending', 'shortlisted', 'rejected'], default: 'pending' },
  appliedAt: { type: Date, default: Date.now },
}, { timestamps: true });
applicationSchema.index({ candidateId: 1, jobId: 1 }, { unique: true });
export default mongoose.model('Application', applicationSchema);

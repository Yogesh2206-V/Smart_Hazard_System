import mongoose from 'mongoose';

const incidentSchema = new mongoose.Schema(
  {
    incidentCode: { type: String, required: true, unique: true },
    hazardType: { type: String, required: true },
    severity: { type: String, enum: ['Low', 'Normal', 'Moderate', 'High', 'Critical'], required: true },
    locationName: { type: String, required: true, trim: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    description: { type: String, required: true, trim: true },
    status: { type: String, default: 'Detected' },
    source: { type: String, default: 'public_report' },
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    detectedAt: { type: Date, default: Date.now },
    resolvedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.model('Incident', incidentSchema);
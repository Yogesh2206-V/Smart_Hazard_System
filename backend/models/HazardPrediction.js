import mongoose from 'mongoose';

const hazardPredictionSchema = new mongoose.Schema(
  {
    hazardType: { type: String, required: true },
    locationName: { type: String, default: null },
    probability: { type: Number, default: null },
    riskScore: { type: Number, default: null },
    riskLevel: { type: String, required: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model('HazardPrediction', hazardPredictionSchema);
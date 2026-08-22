import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema(
  {
    hazardType: { type: String, required: true },
    riskLevel: { type: String, required: true },
    affectedArea: { type: String, required: true },
    message: { type: String, required: true },
    recommendedAction: { type: String, default: null },
    deliveryStatus: { type: String, default: 'pending' },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model('Alert', alertSchema);
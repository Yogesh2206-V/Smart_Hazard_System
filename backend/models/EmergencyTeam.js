import mongoose from 'mongoose';

const emergencyTeamSchema = new mongoose.Schema(
  {
    teamCode: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    type: { type: String, required: true },
    members: { type: Number, default: 0 },
    vehicle: { type: String, default: null },
    latitude: { type: Number, default: null },
    longitude: { type: Number, default: null },
    status: { type: String, default: 'standby' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model('EmergencyTeam', emergencyTeamSchema);
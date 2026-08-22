import mongoose from 'mongoose';

const auditEventSchema = new mongoose.Schema(
  {
    eventType: { type: String, required: true },
    title: { type: String, required: true },
    detail: { type: String, required: true },
    actorUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model('AuditEvent', auditEventSchema);
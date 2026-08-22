import { Router } from 'express';
import Incident from '../models/Incident.js';
import AuditEvent from '../models/AuditEvent.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();
const hazards = ['Flood', 'Fire', 'Cyclone', 'Heatwave', 'Landslide', 'Other'];
const severities = ['Low', 'Normal', 'Moderate', 'High', 'Critical'];

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const { hazardType, severity, locationName, latitude, longitude, description } = req.body;
    const lat = Number(latitude), lng = Number(longitude);

    if (
      !hazards.includes(hazardType) ||
      !severities.includes(severity) ||
      !locationName?.trim() ||
      !description?.trim() ||
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < -90 || lat > 90 ||
      lng < -180 || lng > 180
    ) {
      return res.status(400).json({
        success: false,
        message: 'Provide a hazard type, severity, location, valid coordinates, and description.',
      });
    }

    const incidentCode = `INC-${Date.now().toString().slice(-8)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

    const incident = await Incident.create({
      incidentCode,
      hazardType,
      severity,
      locationName: locationName.trim(),
      latitude: lat,
      longitude: lng,
      description: description.trim(),
      status: 'Detected',
      source: 'public_report',
      reportedBy: req.user.userId,
    });

    await AuditEvent.create({
      eventType: 'incident_reported',
      title: 'Incident reported',
      detail: `${hazardType} incident reported near ${locationName.trim()}.`,
      actorUserId: req.user.userId,
    });

    res.status(201).json({
      success: true,
      message: 'Incident reported successfully.',
      incident: {
        id: incident._id,
        incidentCode,
        hazardType,
        severity,
        status: 'Detected',
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
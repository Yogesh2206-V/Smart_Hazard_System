import { Router } from 'express';
import Incident from '../models/Incident.js';
import Alert from '../models/Alert.js';
import Shelter from '../models/Shelter.js';
import EmergencyTeam from '../models/EmergencyTeam.js';
import HazardPrediction from '../models/HazardPrediction.js';
import AuditEvent from '../models/AuditEvent.js';
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/overview', requireAuth, async (_req, res, next) => {
  try {
    const [incidents, alerts, shelters, responders, predictions] = await Promise.all([
      Incident.countDocuments(),
      Alert.countDocuments(),
      Shelter.countDocuments({ status: 'open' }),
      EmergencyTeam.countDocuments({ status: 'available', isActive: true }),
      HazardPrediction.find().sort({ created_at: -1 }).limit(20),
    ]);

    const riskZones = predictions.map((row) => ({
      id: `prediction-${row._id}`,
      name: row.locationName || 'Monitored location',
      type: row.hazardType,
      risk: Number(row.riskScore || row.probability || 0),
      level: row.riskLevel,
      latitude: Number(row.latitude),
      longitude: Number(row.longitude),
    }));

    res.json({
      success: true,
      metrics: [
        { label: 'Reported incidents', value: incidents, tone: 'orange' },
        { label: 'Active alerts', value: alerts, tone: 'red' },
        { label: 'Open shelters', value: shelters, tone: 'green' },
        { label: 'Available responders', value: responders, tone: 'blue' },
      ],
      riskZones,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/admin/overview', requireAuth, requireAdmin, async (_req, res, next) => {
  try {
    const [teams, events] = await Promise.all([
      EmergencyTeam.find({ isActive: true }).sort({ updated_at: -1 }),
      AuditEvent.find().sort({ created_at: -1 }).limit(10),
    ]);

    res.json({
      success: true,
      teams: teams.map((team) => ({ ...team.toObject(), activeCalls: 0 })),
      events,
    });
  } catch (error) {
    next(error);
  }
});

router.get('/records/:resource', requireAuth, async (req, res, next) => {
  try {
    const resource = req.params.resource;
    let records;

    switch (resource) {
      case 'alerts':
        records = await Alert.find().sort({ created_at: -1 });
        break;
      case 'incidents':
        records = await Incident.find().sort({ created_at: -1 });
        break;
      case 'shelters':
        records = await Shelter.find().sort({ created_at: -1 });
        break;
      case 'responders':
        records = await EmergencyTeam.find().sort({ updated_at: -1 });
        break;
      case 'analytics':
        records = await Incident.aggregate([
          { $group: { _id: '$hazardType', total: { $sum: 1 } } },
          { $sort: { total: -1 } },
        ]);
        break;
      default:
        return res.status(404).json({ success: false, message: 'Unknown dashboard resource.' });
    }

    res.json({ success: true, resource, records });
  } catch (error) {
    next(error);
  }
});

router.get('/risk-map', requireAuth, async (_req, res, next) => {
  try {
    const [predictions, incidents, shelters, responders] = await Promise.all([
      HazardPrediction.find().sort({ created_at: -1 }).limit(100),
      Incident.find({ latitude: { $ne: null }, longitude: { $ne: null } }).sort({ created_at: -1 }).limit(100),
      Shelter.find().sort({ created_at: -1 }).limit(100),
      EmergencyTeam.find({ isActive: true }).sort({ updated_at: -1 }).limit(100),
    ]);

    const zones = [
      ...predictions.map((row) => ({
        id: `prediction-${row._id}`,
        name: row.locationName || 'Prediction',
        type: row.hazardType,
        risk: Number(row.riskScore || 0),
        level: row.riskLevel,
        latitude: Number(row.latitude),
        longitude: Number(row.longitude),
      })),
      ...incidents.map((row) => ({
        id: `incident-${row._id}`,
        name: row.locationName || 'Incident',
        type: row.hazardType,
        risk: 0,
        level: row.severity,
        latitude: Number(row.latitude),
        longitude: Number(row.longitude),
      })),
    ];

    res.json({ success: true, zones, shelters, responders });
  } catch (error) {
    next(error);
  }
});

export default router;
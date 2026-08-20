import {Router} from 'express';
import pool from '../config/db.js';
import {requireAuth} from '../middleware/authMiddleware.js';

const router=Router();
const hazards=['Flood','Fire','Cyclone','Heatwave','Landslide','Other'];
const severities=['Low','Normal','Moderate','High','Critical'];
router.post('/',requireAuth,async(req,res,next)=>{try{const{hazardType,severity,locationName,latitude,longitude,description}=req.body;const lat=Number(latitude),lng=Number(longitude);if(!hazards.includes(hazardType)||!severities.includes(severity)||!locationName?.trim()||!description?.trim()||!Number.isFinite(lat)||!Number.isFinite(lng)||lat<-90||lat>90||lng<-180||lng>180)return res.status(400).json({success:false,message:'Provide a hazard type, severity, location, valid coordinates, and description.'});const incidentCode=`INC-${Date.now().toString().slice(-8)}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;const[result]=await pool.execute('INSERT INTO incidents (incident_code,hazard_type,severity,location_name,latitude,longitude,description,status,source,reported_by) VALUES (?,?,?,?,?,?,?,?,?,?)',[incidentCode,hazardType,severity,locationName.trim(),lat,lng,description.trim(),'Detected','public_report',req.user.userId]);await pool.execute('INSERT INTO audit_events (event_type,title,detail,actor_user_id) VALUES (?,?,?,?)',['incident_reported','Incident reported',`${hazardType} incident reported near ${locationName.trim()}.`,req.user.userId]);res.status(201).json({success:true,message:'Incident reported successfully.',incident:{id:result.insertId,incidentCode,hazardType,severity,status:'Detected'}})}catch(error){next(error)}});
export default router;

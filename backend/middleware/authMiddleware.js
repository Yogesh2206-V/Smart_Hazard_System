import jwt from 'jsonwebtoken';
export function requireAuth(req,res,next){const token=req.headers.authorization?.split(' ')[1];if(!token)return res.status(401).json({success:false,message:'Authentication is required.'});try{req.user=jwt.verify(token,process.env.JWT_SECRET);next()}catch{return res.status(401).json({success:false,message:'Your session has expired.'})}}
export function requireAdmin(req,res,next){if(String(req.user?.role||'').toLowerCase()!=='admin')return res.status(403).json({success:false,message:'Administrator access is required.'});next()}

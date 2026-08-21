import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';

const token=user=>jwt.sign({userId:user.id,role:user.role},process.env.JWT_SECRET,{expiresIn:'8h'});
const accountFields='id,name,email,phone,role,created_at';

export async function register(req,res,next){try{const {name,email,password}=req.body;if(!name||!email||!password||password.length<8)return res.status(400).json({success:false,message:'Name, email, and an 8-character password are required.'});const normalizedEmail=email.trim().toLowerCase();const [found]=await pool.execute('SELECT id FROM users WHERE email=?',[normalizedEmail]);if(found.length)return res.status(409).json({success:false,message:'An account already exists for this email.'});const [result]=await pool.execute('INSERT INTO users (name,email,password_hash,role,is_active) VALUES (?,?,?,?,?)',[name.trim(),normalizedEmail,await bcrypt.hash(password,12),'public',true]);await pool.execute('INSERT INTO audit_events (event_type,title,detail,actor_user_id) VALUES (?,?,?,?)',['account_created','New account registered',`Account created for ${name.trim()}.`,result.insertId]);const user={id:result.insertId,name:name.trim(),email:normalizedEmail,phone:null,role:'public'};res.status(201).json({success:true,token:token(user),user})}catch(error){next(error)}}

export async function login(req,res,next){try{const {email,password}=req.body;if(!email||!password)return res.status(400).json({success:false,message:'Email and password are required.'});const [rows]=await pool.execute(`SELECT ${accountFields},password_hash,is_active FROM users WHERE email=?`,[email.trim().toLowerCase()]);const userRecord=rows[0];if(!userRecord||!userRecord.is_active||!(await bcrypt.compare(password,userRecord.password_hash)))return res.status(401).json({success:false,message:'Incorrect email or password.'});const {password_hash:_passwordHash,is_active:_isActive,...user}=userRecord;res.json({success:true,token:token(user),user})}catch(error){next(error)}}

export async function getAccount(req,res,next){try{const [rows]=await pool.execute(`SELECT ${accountFields} FROM users WHERE id=?`,[req.user.userId]);if(!rows[0])return res.status(404).json({success:false,message:'Account not found.'});res.json({success:true,user:rows[0]})}catch(error){next(error)}}

export async function updateAccount(req,res,next){try{const name=req.body.name?.trim();const phone=req.body.phone?.trim()||null;if(!name)return res.status(400).json({success:false,message:'Full name is required.'});await pool.execute('UPDATE users SET name=?, phone=? WHERE id=?',[name,phone,req.user.userId]);const [rows]=await pool.execute(`SELECT ${accountFields} FROM users WHERE id=?`,[req.user.userId]);res.json({success:true,user:rows[0]})}catch(error){next(error)}}

export async function listAccounts(_req,res,next){try{const [users]=await pool.query(`SELECT ${accountFields} FROM users ORDER BY created_at DESC, id DESC`);res.json({success:true,users})}catch(error){next(error)}}

export async function deleteAccount(req,res,next){
  const accountId=Number(req.params.id);
  if(!Number.isSafeInteger(accountId)||accountId<1)return res.status(400).json({success:false,message:'A valid account ID is required.'});
  const connection=await pool.getConnection();
  try{
    await connection.beginTransaction();
    const [users]=await connection.execute('SELECT id FROM users WHERE id=?',[accountId]);
    if(!users.length){await connection.rollback();return res.status(404).json({success:false,message:'Account not found.'});}
    await connection.execute('DELETE FROM responders WHERE user_id=?',[accountId]);
    await connection.execute('DELETE FROM incidents WHERE reported_by=?',[accountId]);
    await connection.execute('DELETE FROM users WHERE id=?',[accountId]);
    await connection.commit();
    res.json({success:true,message:'Account deleted.'});
  }catch(error){await connection.rollback();next(error)}finally{connection.release()}
}

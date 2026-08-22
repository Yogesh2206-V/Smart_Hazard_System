import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import AuditEvent from '../models/AuditEvent.js';

const token = (user) =>
  jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });

const accountFields = '_id name email phone role created_at';

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8)
      return res.status(400).json({ success: false, message: 'Name, email, and an 8-character password are required.' });

    const normalizedEmail = email.trim().toLowerCase();
    const found = await User.findOne({ email: normalizedEmail });
    if (found) return res.status(409).json({ success: false, message: 'An account already exists for this email.' });

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: await bcrypt.hash(password, 12),
      role: 'public',
      isActive: true,
    });

    await AuditEvent.create({
      eventType: 'account_created',
      title: 'New account registered',
      detail: `Account created for ${name.trim()}.`,
      actorUserId: user._id,
    });

    const userData = { _id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role };
    res.status(201).json({ success: true, token: token(userData), user: userData });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password are required.' });

    const userRecord = await User.findOne({ email: email.trim().toLowerCase() });
    if (!userRecord || !userRecord.isActive || !(await bcrypt.compare(password, userRecord.passwordHash)))
      return res.status(401).json({ success: false, message: 'Incorrect email or password.' });

    const user = { _id: userRecord._id, name: userRecord.name, email: userRecord.email, phone: userRecord.phone, role: userRecord.role };
    res.json({ success: true, token: token(user), user });
  } catch (error) {
    next(error);
  }
}

export async function getAccount(req, res, next) {
  try {
    const user = await User.findById(req.user.userId).select(accountFields);
    if (!user) return res.status(404).json({ success: false, message: 'Account not found.' });
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
}

export async function updateAccount(req, res, next) {
  try {
    const name = req.body.name?.trim();
    const phone = req.body.phone?.trim() || null;
    if (!name) return res.status(400).json({ success: false, message: 'Full name is required.' });

    await User.findByIdAndUpdate(req.user.userId, { name, phone });
    const user = await User.findById(req.user.userId).select(accountFields);
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
}

export async function listAccounts(_req, res, next) {
  try {
    const users = await User.find().select(accountFields).sort({ created_at: -1 });
    res.json({ success: true, users });
  } catch (error) {
    next(error);
  }
}

export async function deleteAccount(req, res, next) {
  try {
    const accountId = req.params.id;
    const user = await User.findById(accountId);
    if (!user) return res.status(404).json({ success: false, message: 'Account not found.' });

    await User.findByIdAndDelete(accountId);
    res.json({ success: true, message: 'Account deleted.' });
  } catch (error) {
    next(error);
  }
}
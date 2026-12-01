import { Router } from 'express';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import { storageService } from '../services/storageService.js';

const router = Router();

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  const [salt, key] = (storedHash || '').split(':');
  if (!salt || !key) return false;
  const keyBuf = Buffer.from(key, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

router.post('/signup', async (req, res, next) => {
  try {
    const { name = '', email = '', password = '', city = 'India', preferredLanguage = 'hi' } =
      req.body || {};

    const cleanEmail = String(email).trim().toLowerCase();
    const cleanName = String(name).trim();
    const cleanPassword = String(password);

    if (!cleanName || cleanName.length < 2) {
      return res.status(400).json({ success: false, error: 'Please enter your full name.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
    }
    if (cleanPassword.length < 6) {
      return res
        .status(400)
        .json({ success: false, error: 'Password must be at least 6 characters.' });
    }

    const existing = await storageService.findUserByEmail(cleanEmail);
    if (existing) {
      return res
        .status(409)
        .json({ success: false, error: 'An account with this email already exists. Please sign in.' });
    }

    const user = {
      id: `user-${uuidv4().slice(0, 8)}`,
      name: cleanName,
      email: cleanEmail,
      city: String(city || 'India').trim(),
      preferredLanguage,
      passwordHash: hashPassword(cleanPassword),
      createdAt: new Date().toISOString()
    };

    await storageService.createUser(user);

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          city: user.city,
          preferredLanguage: user.preferredLanguage,
          isDemo: false
        },
        token: crypto.randomBytes(24).toString('hex')
      }
    });
  } catch (err) {
    next(err);
  }
});

router.post('/signin', async (req, res, next) => {
  try {
    const { email = '', password = '' } = req.body || {};
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPassword = String(password);

    if (!cleanEmail || !cleanPassword) {
      return res
        .status(400)
        .json({ success: false, error: 'Email and password are required.' });
    }

    const user = await storageService.findUserByEmail(cleanEmail);
    if (!user || !verifyPassword(cleanPassword, user.passwordHash)) {
      return res.status(401).json({ success: false, error: 'Invalid email or password.' });
    }

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          city: user.city,
          preferredLanguage: user.preferredLanguage,
          isDemo: false
        },
        token: crypto.randomBytes(24).toString('hex')
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;

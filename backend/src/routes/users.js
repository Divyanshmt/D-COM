import express from 'express';
import { authRequired } from '../middleware/auth.js';
import { User } from '../models/User.js';

const router = express.Router();

router.get('/me', authRequired, async (req, res) => {
  const user = await User.findById(req.user.id).select('_id name email createdAt');
  return res.json({ user });
});

// Convenience endpoint to list other users (helps choosing the 1:1 partner)
router.get('/', authRequired, async (req, res) => {
  const users = await User.find({ _id: { $ne: req.user.id } }).select('_id name email');
  return res.json({ users });
});

export default router;


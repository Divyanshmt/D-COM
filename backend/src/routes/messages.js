import express from 'express';
import { query, body } from 'express-validator';
import mongoose from 'mongoose';
import { authRequired } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { Message } from '../models/Message.js';
import { getIO } from '../server.js';

const router = express.Router();

router.get(
  '/',
  authRequired,
  [query('with').isString().custom((v) => mongoose.Types.ObjectId.isValid(v))],
  validateRequest,
  async (req, res) => {
    const me = req.user.id;
    const other = req.query.with;
    const messages = await Message.find({
      $or: [
        { from: me, to: other },
        { from: other, to: me },
      ],
    })
      .sort({ createdAt: 1 })
      .limit(1000)
      .lean();
    return res.json({ messages });
  }
);

router.post(
  '/',
  authRequired,
  [
    body('to').isString().custom((v) => mongoose.Types.ObjectId.isValid(v)),
    body('content').isString().trim().isLength({ min: 1, max: 5000 }).escape(),
  ],
  validateRequest,
  async (req, res) => {
    const from = req.user.id;
    const { to, content } = req.body;
    const message = await Message.create({ from, to, content });

    const io = getIO();
    if (io) {
      io.to(to.toString()).emit('private_message', {
        _id: message._id,
        from: message.from.toString(),
        to: message.to.toString(),
        content: message.content,
        createdAt: message.createdAt,
        read: message.read,
      });
    }

    return res.status(201).json({ message });
  }
);

export default router;


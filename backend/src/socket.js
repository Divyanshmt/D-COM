import jwt from 'jsonwebtoken';
import { JWT_SECRET } from './config.js';
import { Message } from './models/Message.js';

// Map of userId -> Set of socketIds
const userIdToSockets = new Map();

export function initializeSocket(io) {
  io.use((socket, next) => {
    const token = socket.handshake?.auth?.token || null;
    if (!token) return next(new Error('Unauthorized'));
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      socket.user = { id: payload.id, email: payload.email, name: payload.name };
      return next();
    } catch (err) {
      return next(new Error('Unauthorized'));
    }
  });

  io.on('connection', (socket) => {
    const userId = socket.user.id.toString();

    // Join a personal room equal to userId for easy targeting
    socket.join(userId);

    if (!userIdToSockets.has(userId)) userIdToSockets.set(userId, new Set());
    userIdToSockets.get(userId).add(socket.id);

    socket.on('disconnect', () => {
      const set = userIdToSockets.get(userId);
      if (set) {
        set.delete(socket.id);
        if (set.size === 0) userIdToSockets.delete(userId);
      }
    });

    socket.on('private_message', async (payload, ack) => {
      try {
        const to = payload?.to?.toString?.() || payload?.to;
        const content = (payload?.content || '').toString().trim();
        if (!to || content.length === 0) {
          if (ack) ack({ ok: false, error: 'Invalid payload' });
          return;
        }
        const message = await Message.create({ from: userId, to, content });

        // Emit to recipient
        io.to(to).emit('private_message', {
          _id: message._id,
          from: message.from.toString(),
          to: message.to.toString(),
          content: message.content,
          createdAt: message.createdAt,
          read: message.read,
        });

        // Echo back to sender so they see it immediately
        io.to(userId).emit('private_message', {
          _id: message._id,
          from: message.from.toString(),
          to: message.to.toString(),
          content: message.content,
          createdAt: message.createdAt,
          read: message.read,
        });

        if (ack) ack({ ok: true, messageId: message._id });
      } catch (err) {
        if (ack) ack({ ok: false, error: 'Server error' });
      }
    });

    socket.on('message_read', async (payload, ack) => {
      try {
        const partnerId = payload?.with;
        const messageId = payload?.messageId;
        let updatedCount = 0;
        if (partnerId) {
          const res = await Message.updateMany(
            { from: partnerId, to: userId, read: false },
            { $set: { read: true } }
          );
          updatedCount = res.modifiedCount || 0;
          if (updatedCount > 0) {
            // Notify partner that their messages were read
            io.to(partnerId).emit('messages_marked_read', { by: userId });
          }
        } else if (messageId) {
          const res = await Message.findOneAndUpdate(
            { _id: messageId, to: userId },
            { $set: { read: true } },
            { new: true }
          );
          updatedCount = res ? 1 : 0;
          if (res) {
            io.to(res.from.toString()).emit('message_read', { messageId: res._id, by: userId });
          }
        }
        if (ack) ack({ ok: true, updated: updatedCount });
      } catch (err) {
        if (ack) ack({ ok: false, error: 'Server error' });
      }
    });
  });
}

export function getOnlineUserIds() {
  return Array.from(userIdToSockets.keys());
}


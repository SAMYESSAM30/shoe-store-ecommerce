import express from 'express';
import Chat from '../models/Chat.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get or create chat (User's own chat)
router.get('/', protect, async (req, res) => {
  try {
    let chat = await Chat.findOne({ user: req.user._id });
    
    if (!chat) {
      chat = new Chat({
        user: req.user._id,
        messages: []
      });
      await chat.save();
    }

    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Send message
router.post('/message', protect, async (req, res) => {
  try {
    const { message } = req.body;
    
    let chat = await Chat.findOne({ user: req.user._id });
    
    if (!chat) {
      chat = new Chat({
        user: req.user._id,
        messages: []
      });
    }

    chat.messages.push({
      sender: 'user',
      message,
      timestamp: new Date()
    });

    // Auto-reply (can be replaced with AI or admin response)
    setTimeout(async () => {
      chat.messages.push({
        sender: 'admin',
        message: 'شكراً لتواصلك معنا. سنرد عليك قريباً.',
        timestamp: new Date()
      });
      await chat.save();
    }, 1000);

    await chat.save();
    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all chats (Admin only)
router.get('/all', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin only' });
    }

    const chats = await Chat.find()
      .populate('user', 'name email')
      .sort('-updatedAt');

    res.json({ chats });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin reply
router.post('/reply/:chatId', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin only' });
    }

    const { message } = req.body;
    const chat = await Chat.findById(req.params.chatId);

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    chat.messages.push({
      sender: 'admin',
      message,
      timestamp: new Date()
    });

    await chat.save();
    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


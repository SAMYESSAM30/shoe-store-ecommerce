import express from 'express';
import ActivityLog from '../models/ActivityLog.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Get activity logs (Admin only)
router.get('/', protect, admin, async (req, res) => {
  try {
    const { 
      user, 
      entity, 
      action,
      startDate, 
      endDate,
      page = 1, 
      limit = 50 
    } = req.query;

    const query = {};
    
    if (user) query.user = user;
    if (entity) query.entity = entity;
    if (action) query.action = action;
    
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const logs = await ActivityLog.find(query)
      .populate('user', 'name email')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await ActivityLog.countDocuments(query);

    res.json({
      logs,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Export activity logs to CSV
router.get('/export', protect, admin, async (req, res) => {
  try {
    const { parse } = await import('json2csv');
    const logs = await ActivityLog.find()
      .populate('user', 'name email')
      .sort('-createdAt')
      .limit(10000);

    const csvData = logs.map(log => ({
      'Date': log.createdAt.toISOString(),
      'User': log.user?.name || '',
      'Email': log.user?.email || '',
      'Action': log.action,
      'Entity': log.entity,
      'Description': log.description,
      'IP Address': log.ipAddress
    }));

    const csv = parse(csvData);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=activity_logs.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


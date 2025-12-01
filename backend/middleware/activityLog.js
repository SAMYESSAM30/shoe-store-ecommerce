import ActivityLog from '../models/ActivityLog.js';

export const logActivity = async (req, action, entity, entityId, description, changes = null) => {
  try {
    if (!req.user) return;

    await ActivityLog.create({
      user: req.user._id,
      action,
      entity,
      entityId,
      description,
      changes,
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('user-agent')
    });
  } catch (error) {
    console.error('Error logging activity:', error);
  }
};

export default logActivity;


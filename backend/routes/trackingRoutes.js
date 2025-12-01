import express from 'express';
import Order from '../models/Order.js';
import { protect } from '../middleware/auth.js';
import { sendOrderStatusUpdate } from '../services/emailService.js';

const router = express.Router();

// Get order tracking
router.get('/order/:orderId', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId)
      .populate('user', 'name email');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user owns the order or is admin
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Build tracking timeline
    const timeline = [
      {
        status: 'pending',
        label: 'قيد الانتظار',
        date: order.createdAt,
        description: 'تم استلام الطلب'
      }
    ];

    if (order.statusHistory) {
      order.statusHistory.forEach(history => {
        timeline.push({
          status: history.status,
          label: getStatusLabel(history.status),
          date: history.date,
          description: history.description || ''
        });
      });
    } else {
      // Add current status if no history
      if (order.status !== 'pending') {
        timeline.push({
          status: order.status,
          label: getStatusLabel(order.status),
          date: order.updatedAt,
          description: ''
        });
      }
    }

    res.json({
      order: {
        id: order._id,
        status: order.status,
        totalPrice: order.totalPrice,
        trackingNumber: order.trackingNumber
      },
      timeline: timeline.sort((a, b) => new Date(a.date) - new Date(b.date))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status with tracking (Admin only)
router.put('/order/:orderId/status', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin only' });
    }

    const { status, trackingNumber, description } = req.body;
    const order = await Order.findById(req.params.orderId)
      .populate('user', 'email name');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Add to status history
    if (!order.statusHistory) {
      order.statusHistory = [];
    }

    order.statusHistory.push({
      status,
      date: new Date(),
      description: description || ''
    });

    order.status = status;
    if (trackingNumber) {
      order.trackingNumber = trackingNumber;
    }

    await order.save();

    // Send email notification
    if (order.user?.email) {
      await sendOrderStatusUpdate(order, status, order.user.email);
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

function getStatusLabel(status) {
  const labels = {
    pending: 'قيد الانتظار',
    processing: 'قيد المعالجة',
    shipped: 'تم الشحن',
    delivered: 'تم التسليم',
    cancelled: 'ملغي'
  };
  return labels[status] || status;
}

export default router;


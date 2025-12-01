import express from 'express';
import Settings from '../models/Settings.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Get settings
router.get('/', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    
    // If no settings exist, create default
    if (!settings) {
      settings = new Settings({
        general: {
          storeName: 'متجر الأحذية',
          storeEmail: 'info@shoestore.com',
          storePhone: '01234567890',
          storeAddress: 'القاهرة، مصر',
          currency: 'EGP',
          language: 'ar'
        },
        shipping: {
          freeShippingThreshold: 500,
          shippingCost: 50,
          shippingMethods: ['standard', 'express']
        },
        payment: {
          stripeEnabled: true,
          cashOnDelivery: true,
          bankTransfer: true
        },
        notifications: {
          emailNotifications: true,
          orderNotifications: true,
          lowStockAlerts: true
        }
      });
      await settings.save();
    }
    
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update settings (Admin only)
router.put('/', protect, admin, async (req, res) => {
  try {
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = new Settings(req.body);
    } else {
      Object.assign(settings, req.body);
    }
    
    await settings.save();
    res.json(settings);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;


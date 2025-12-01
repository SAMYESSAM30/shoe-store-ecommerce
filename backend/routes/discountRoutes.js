import express from 'express';
import Discount from '../models/Discount.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Get all discounts
router.get('/', async (req, res) => {
  try {
    const discounts = await Discount.find()
      .sort('-createdAt');
    res.json({ discounts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single discount
router.get('/:id', async (req, res) => {
  try {
    const discount = await Discount.findById(req.params.id);
    if (!discount) {
      return res.status(404).json({ message: 'Discount not found' });
    }
    res.json(discount);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create discount (Admin only)
router.post('/', protect, admin, async (req, res) => {
  try {
    const discount = new Discount(req.body);
    const savedDiscount = await discount.save();
    res.status(201).json(savedDiscount);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update discount (Admin only)
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const discount = await Discount.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!discount) {
      return res.status(404).json({ message: 'Discount not found' });
    }
    res.json(discount);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete discount (Admin only)
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const discount = await Discount.findByIdAndDelete(req.params.id);
    if (!discount) {
      return res.status(404).json({ message: 'Discount not found' });
    }
    res.json({ message: 'Discount deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Validate discount code
router.post('/validate/:code', async (req, res) => {
  try {
    const discount = await Discount.findOne({ 
      code: req.params.code.toUpperCase(),
      active: true
    });

    if (!discount) {
      return res.status(404).json({ message: 'Invalid discount code' });
    }

    // Check if discount is still valid
    const now = new Date();
    if (discount.startDate && new Date(discount.startDate) > now) {
      return res.status(400).json({ message: 'Discount not yet active' });
    }
    if (discount.endDate && new Date(discount.endDate) < now) {
      return res.status(400).json({ message: 'Discount has expired' });
    }

    // Check usage limit
    if (discount.usageLimit && discount.usedCount >= discount.usageLimit) {
      return res.status(400).json({ message: 'Discount usage limit reached' });
    }

    res.json(discount);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


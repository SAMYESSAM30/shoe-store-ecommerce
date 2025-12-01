import express from 'express';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Advanced search
router.get('/', async (req, res) => {
  try {
    const { q, type = 'all', limit = 20 } = req.query;
    
    if (!q || q.trim().length === 0) {
      return res.json({ results: [] });
    }

    const searchQuery = { $regex: q, $options: 'i' };
    const results = [];

    // Search products
    if (type === 'all' || type === 'products') {
      const products = await Product.find({
        $or: [
          { name: searchQuery },
          { nameAr: searchQuery },
          { description: searchQuery },
          { descriptionAr: searchQuery }
        ]
      })
        .populate('category', 'nameAr')
        .populate('brand', 'nameAr')
        .limit(parseInt(limit))
        .select('name nameAr images price discount category brand');

      results.push(...products.map(p => ({
        type: 'product',
        id: p._id,
        title: p.nameAr || p.name,
        subtitle: p.brand?.nameAr || p.brand?.name,
        image: p.images[0],
        price: p.price,
        url: `/products/${p._id}`
      })));
    }

    // Search orders (Admin only)
    if ((type === 'all' || type === 'orders') && req.user?.role === 'admin') {
      const orders = await Order.find({
        $or: [
          { _id: searchQuery },
          { 'shippingAddress.name': searchQuery },
          { 'shippingAddress.email': searchQuery }
        ]
      })
        .populate('user', 'name email')
        .limit(parseInt(limit))
        .select('_id totalPrice status createdAt user');

      results.push(...orders.map(o => ({
        type: 'order',
        id: o._id,
        title: `طلب #${o._id.toString().slice(-8)}`,
        subtitle: o.user?.name || o.user?.email,
        price: o.totalPrice,
        status: o.status,
        url: `/admin/orders/${o._id}`
      })));
    }

    // Search users (Admin only)
    if ((type === 'all' || type === 'users') && req.user?.role === 'admin') {
      const users = await User.find({
        $or: [
          { name: searchQuery },
          { email: searchQuery },
          { phone: searchQuery }
        ]
      })
        .limit(parseInt(limit))
        .select('name email phone role');

      results.push(...users.map(u => ({
        type: 'user',
        id: u._id,
        title: u.name,
        subtitle: u.email,
        role: u.role,
        url: `/admin/users/${u._id}`
      })));
    }

    res.json({ results, count: results.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Search suggestions
router.get('/suggestions', async (req, res) => {
  try {
    const { q, limit = 5 } = req.query;
    
    if (!q || q.trim().length < 2) {
      return res.json({ suggestions: [] });
    }

    const searchQuery = { $regex: q, $options: 'i' };
    const products = await Product.find({
      $or: [
        { name: searchQuery },
        { nameAr: searchQuery }
      ]
    })
      .limit(parseInt(limit))
      .select('name nameAr');

    const suggestions = products.map(p => ({
      text: p.nameAr || p.name,
      type: 'product'
    }));

    res.json({ suggestions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


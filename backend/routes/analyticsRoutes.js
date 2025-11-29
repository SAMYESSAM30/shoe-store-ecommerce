import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Brand from '../models/Brand.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Get dashboard statistics
router.get('/dashboard', protect, admin, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const dateFilter = {};
    
    if (startDate || endDate) {
      dateFilter.createdAt = {};
      if (startDate) dateFilter.createdAt.$gte = new Date(startDate);
      if (endDate) dateFilter.createdAt.$lte = new Date(endDate);
    }

    // Total sales
    const totalSales = await Order.aggregate([
      { $match: { ...dateFilter, isPaid: true } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);

    // Total orders
    const totalOrders = await Order.countDocuments(dateFilter);

    // Total users
    const totalUsers = await User.countDocuments();

    // Total products
    const totalProducts = await Product.countDocuments();

    // Orders by status
    const ordersByStatus = await Order.aggregate([
      { $match: dateFilter },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Sales by month
    const salesByMonth = await Order.aggregate([
      { $match: { ...dateFilter, isPaid: true } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          total: { $sum: '$totalPrice' },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Top selling products
    const topProducts = await Product.find()
      .sort({ sold: -1 })
      .limit(10)
      .select('name nameAr images sold price');

    // Top categories
    const topCategories = await Order.aggregate([
      { $match: { ...dateFilter, isPaid: true } },
      { $unwind: '$orderItems' },
      {
        $lookup: {
          from: 'products',
          localField: 'orderItems.product',
          foreignField: '_id',
          as: 'product'
        }
      },
      { $unwind: '$product' },
      {
        $lookup: {
          from: 'categories',
          localField: 'product.category',
          foreignField: '_id',
          as: 'category'
        }
      },
      { $unwind: '$category' },
      {
        $group: {
          _id: '$category._id',
          name: { $first: '$category.name' },
          nameAr: { $first: '$category.nameAr' },
          total: { $sum: '$orderItems.price' },
          count: { $sum: '$orderItems.quantity' }
        }
      },
      { $sort: { total: -1 } },
      { $limit: 10 }
    ]);

    // Top brands
    const topBrands = await Order.aggregate([
      { $match: { ...dateFilter, isPaid: true } },
      { $unwind: '$orderItems' },
      {
        $lookup: {
          from: 'products',
          localField: 'orderItems.product',
          foreignField: '_id',
          as: 'product'
        }
      },
      { $unwind: '$product' },
      {
        $lookup: {
          from: 'brands',
          localField: 'product.brand',
          foreignField: '_id',
          as: 'brand'
        }
      },
      { $unwind: '$brand' },
      {
        $group: {
          _id: '$brand._id',
          name: { $first: '$brand.name' },
          nameAr: { $first: '$brand.nameAr' },
          total: { $sum: '$orderItems.price' },
          count: { $sum: '$orderItems.quantity' }
        }
      },
      { $sort: { total: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      totalSales: totalSales[0]?.total || 0,
      totalOrders,
      totalUsers,
      totalProducts,
      ordersByStatus,
      salesByMonth,
      topProducts,
      topCategories,
      topBrands
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


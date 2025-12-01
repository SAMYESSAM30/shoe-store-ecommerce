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

// Get reports data
router.get('/reports', protect, admin, async (req, res) => {
  try {
    const { range = '30days' } = req.query;
    
    // Calculate date range
    const now = new Date();
    let startDate = new Date();
    
    switch (range) {
      case '7days':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30days':
        startDate.setDate(now.getDate() - 30);
        break;
      case '90days':
        startDate.setDate(now.getDate() - 90);
        break;
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        startDate.setDate(now.getDate() - 30);
    }

    const dateFilter = { createdAt: { $gte: startDate } };

    // Total sales
    const totalSalesResult = await Order.aggregate([
      { $match: { ...dateFilter, isPaid: true } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);
    const totalSales = totalSalesResult[0]?.total || 0;

    // Total orders
    const totalOrders = await Order.countDocuments(dateFilter);

    // Average order value
    const avgOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;

    // New customers
    const newCustomers = await User.countDocuments({
      createdAt: { $gte: startDate }
    });

    // Daily sales
    const dailySales = await Order.aggregate([
      { $match: { ...dateFilter, isPaid: true } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          sales: { $sum: '$totalPrice' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Orders by status
    const ordersByStatus = await Order.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Top products
    const topProducts = await Order.aggregate([
      { $match: { ...dateFilter, isPaid: true } },
      { $unwind: '$orderItems' },
      {
        $group: {
          _id: '$orderItems.product',
          quantity: { $sum: '$orderItems.quantity' },
          total: { $sum: '$orderItems.price' }
        }
      },
      { $sort: { total: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'products',
          localField: '_id',
          foreignField: '_id',
          as: 'product'
        }
      },
      { $unwind: '$product' },
      {
        $project: {
          _id: 1,
          name: '$product.nameAr',
          image: { $arrayElemAt: ['$product.images', 0] },
          quantity: 1,
          total: 1,
          percentage: { $multiply: [{ $divide: ['$total', totalSales] }, 100] }
        }
      }
    ]);

    res.json({
      totalSales,
      totalOrders,
      averageOrderValue: avgOrderValue,
      newCustomers,
      dailySales: dailySales.map(item => ({
        date: item._id,
        sales: item.sales
      })),
      ordersByStatus: ordersByStatus.map(item => ({
        status: item._id,
        count: item.count
      })),
      topProducts: topProducts.map(item => ({
        _id: item._id,
        name: item.name,
        image: item.image,
        quantity: item.quantity,
        total: item.total,
        percentage: item.percentage
      }))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get analytics data
router.get('/', protect, admin, async (req, res) => {
  try {
    const { range = '30days' } = req.query;
    
    const now = new Date();
    let startDate = new Date();
    
    switch (range) {
      case '7days':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30days':
        startDate.setDate(now.getDate() - 30);
        break;
      case '90days':
        startDate.setDate(now.getDate() - 90);
        break;
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
    }

    const dateFilter = { createdAt: { $gte: startDate } };

    // Calculate conversion rate (simplified)
    const totalVisits = 10000; // This would come from analytics service
    const totalOrders = await Order.countDocuments(dateFilter);
    const conversionRate = totalVisits > 0 ? (totalOrders / totalVisits) * 100 : 0;

    // Average cart value
    const avgCartResult = await Order.aggregate([
      { $match: { ...dateFilter, isPaid: true } },
      { $group: { _id: null, avg: { $avg: '$totalPrice' } } }
    ]);
    const averageCartValue = avgCartResult[0]?.avg || 0;

    // Repeat customers
    const repeatCustomersResult = await Order.aggregate([
      { $match: { ...dateFilter, isPaid: true } },
      {
        $group: {
          _id: '$user',
          orderCount: { $sum: 1 }
        }
      },
      { $match: { orderCount: { $gt: 1 } } },
      { $count: 'repeatCustomers' }
    ]);
    const repeatCustomers = repeatCustomersResult[0]?.repeatCustomers || 0;
    const totalCustomers = await User.countDocuments();
    const repeatCustomerRate = totalCustomers > 0 ? (repeatCustomers / totalCustomers) * 100 : 0;

    // Trends
    const trends = await Order.aggregate([
      { $match: { ...dateFilter, isPaid: true } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          sales: { $sum: '$totalPrice' },
          orders: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Sales distribution by category
    const salesDistribution = await Order.aggregate([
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
          name: { $first: '$category.nameAr' },
          value: { $sum: '$orderItems.price' }
        }
      },
      { $sort: { value: -1 } },
      { $limit: 5 }
    ]);

    res.json({
      conversionRate,
      averageCartValue,
      repeatCustomers: repeatCustomerRate,
      trends: trends.map(item => ({
        date: item._id,
        sales: item.sales,
        orders: item.orders
      })),
      salesDistribution: salesDistribution.map(item => ({
        name: item.name,
        value: item.value
      }))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


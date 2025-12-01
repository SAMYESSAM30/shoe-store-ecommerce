import express from 'express';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { protect, admin } from '../middleware/auth.js';
import { parse } from 'json2csv';

const router = express.Router();

// Bulk delete products
router.post('/products/delete', protect, admin, async (req, res) => {
  try {
    const { ids } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'Product IDs are required' });
    }

    const result = await Product.deleteMany({ _id: { $in: ids } });
    res.json({ 
      message: `Deleted ${result.deletedCount} products`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Bulk update products
router.post('/products/update', protect, admin, async (req, res) => {
  try {
    const { ids, data } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'Product IDs are required' });
    }
    if (!data || Object.keys(data).length === 0) {
      return res.status(400).json({ message: 'Update data is required' });
    }

    const result = await Product.updateMany(
      { _id: { $in: ids } },
      { $set: data }
    );
    res.json({ 
      message: `Updated ${result.modifiedCount} products`,
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Bulk update order status
router.post('/orders/status', protect, admin, async (req, res) => {
  try {
    const { ids, status, trackingNumber } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'Order IDs are required' });
    }
    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    const updateData = { status };
    if (trackingNumber) {
      updateData.trackingNumber = trackingNumber;
    }

    const result = await Order.updateMany(
      { _id: { $in: ids } },
      { $set: updateData }
    );
    res.json({ 
      message: `Updated ${result.modifiedCount} orders`,
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Bulk update inventory
router.post('/inventory/update', protect, admin, async (req, res) => {
  try {
    const { updates } = req.body; // [{ productId, size, stock }]
    if (!updates || !Array.isArray(updates) || updates.length === 0) {
      return res.status(400).json({ message: 'Updates array is required' });
    }

    const results = [];
    for (const update of updates) {
      const product = await Product.findById(update.productId);
      if (product) {
        const sizeIndex = product.sizes.findIndex(s => s.size === update.size);
        if (sizeIndex !== -1) {
          product.sizes[sizeIndex].stock = update.stock;
          await product.save();
          results.push({ productId: update.productId, size: update.size, success: true });
        } else {
          results.push({ productId: update.productId, size: update.size, success: false, error: 'Size not found' });
        }
      } else {
        results.push({ productId: update.productId, size: update.size, success: false, error: 'Product not found' });
      }
    }

    res.json({ 
      message: `Updated ${results.filter(r => r.success).length} inventory items`,
      results
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Export products to CSV
router.get('/products/export', protect, admin, async (req, res) => {
  try {
    const products = await Product.find()
      .populate('category', 'nameAr')
      .populate('brand', 'nameAr')
      .select('name nameAr price discount category brand sizes');

    const csvData = products.map(product => ({
      'ID': product._id,
      'Name (EN)': product.name,
      'Name (AR)': product.nameAr,
      'Price': product.price,
      'Discount': product.discount || 0,
      'Category': product.category?.nameAr || '',
      'Brand': product.brand?.nameAr || '',
      'Total Stock': product.sizes?.reduce((sum, s) => sum + s.stock, 0) || 0
    }));

    const csv = parse(csvData);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=products.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Export orders to CSV
router.get('/orders/export', protect, admin, async (req, res) => {
  try {
    const { startDate, endDate, status } = req.query;
    const query = {};
    
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }
    if (status) query.status = status;

    const orders = await Order.find(query)
      .populate('user', 'name email')
      .sort('-createdAt');

    const csvData = orders.map(order => ({
      'Order ID': order._id,
      'Date': order.createdAt.toISOString().split('T')[0],
      'Customer': order.user?.name || '',
      'Email': order.user?.email || '',
      'Status': order.status,
      'Total': order.totalPrice,
      'Payment Method': order.paymentMethod,
      'Items': order.orderItems?.length || 0
    }));

    const csv = parse(csvData);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=orders.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


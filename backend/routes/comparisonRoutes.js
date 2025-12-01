import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// Compare products
router.get('/compare', async (req, res) => {
  try {
    const { ids } = req.query;
    
    if (!ids) {
      return res.status(400).json({ message: 'Product IDs are required' });
    }

    const productIds = ids.split(',').slice(0, 5); // Max 5 products
    const products = await Product.find({ _id: { $in: productIds } })
      .populate('category', 'nameAr')
      .populate('brand', 'nameAr')
      .select('name nameAr price discount images category brand sizes colors rating numReviews description descriptionAr');

    if (products.length === 0) {
      return res.status(404).json({ message: 'No products found' });
    }

    // Format comparison data
    const comparison = {
      products: products.map(p => ({
        id: p._id,
        name: p.nameAr || p.name,
        brand: p.brand?.nameAr || p.brand?.name,
        price: p.price,
        discount: p.discount || 0,
        finalPrice: p.discount > 0 ? p.price * (1 - p.discount / 100) : p.price,
        image: p.images[0],
        category: p.category?.nameAr || p.category?.name,
        sizes: p.sizes?.map(s => s.size) || [],
        colors: p.colors || [],
        rating: p.rating || 0,
        numReviews: p.numReviews || 0,
        description: p.descriptionAr || p.description
      })),
      features: [
        { name: 'السعر', key: 'price' },
        { name: 'الخصم', key: 'discount' },
        { name: 'السعر النهائي', key: 'finalPrice' },
        { name: 'التقييم', key: 'rating' },
        { name: 'عدد التقييمات', key: 'numReviews' }
      ]
    };

    res.json(comparison);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


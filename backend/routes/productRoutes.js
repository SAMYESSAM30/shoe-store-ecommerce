import express from 'express';
import Product from '../models/Product.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Get all products with filters
router.get('/', async (req, res) => {
  try {
    const {
      category,
      brand,
      gender,
      minPrice,
      maxPrice,
      search,
      featured,
      newArrival,
      bestSeller,
      sort,
      page = 1,
      limit = 12
    } = req.query;

    const query = {};

    if (category) query.category = category;
    if (brand) query.brand = brand;
    if (gender) query.gender = gender;
    if (featured === 'true') query.featured = true;
    if (newArrival === 'true') query.newArrival = true;
    if (bestSeller === 'true') query.bestSeller = true;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$text = { $search: search };
    }

    const sortOptions = {};
    if (sort === 'price-low') sortOptions.price = 1;
    else if (sort === 'price-high') sortOptions.price = -1;
    else if (sort === 'rating') sortOptions.rating = -1;
    else if (sort === 'newest') sortOptions.createdAt = -1;
    else sortOptions.createdAt = -1;

    const products = await Product.find(query)
      .populate('category', 'name nameAr')
      .populate('brand', 'name nameAr logo')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Product.countDocuments(query);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get products as cards (simplified format for cards display) - MUST be before /:id
router.get('/cards/list', async (req, res) => {
  try {
    const {
      category,
      brand,
      featured,
      newArrival,
      bestSeller,
      limit = 20
    } = req.query;

    const query = {};
    if (category) query.category = category;
    if (brand) query.brand = brand;
    if (featured === 'true') query.featured = true;
    if (newArrival === 'true') query.newArrival = true;
    if (bestSeller === 'true') query.bestSeller = true;

    const products = await Product.find(query)
      .populate('category', 'name nameAr')
      .populate('brand', 'name nameAr logo')
      .select('name nameAr price originalPrice discount images brand category featured newArrival bestSeller rating numReviews')
      .limit(Number(limit))
      .sort('-createdAt');

    // Format products for card display
    const cards = products.map(product => ({
      id: product._id,
      name: product.nameAr || product.name,
      brand: product.brand?.nameAr || product.brand?.name,
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      discount: product.discount || 0,
      finalPrice: product.discount > 0 
        ? product.price * (1 - product.discount / 100)
        : product.price,
      image: product.images[0] || '',
      images: product.images || [],
      featured: product.featured,
      newArrival: product.newArrival,
      bestSeller: product.bestSeller,
      rating: product.rating,
      numReviews: product.numReviews,
      category: product.category?.nameAr || product.category?.name
    }));

    res.json({
      success: true,
      count: cards.length,
      cards
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name nameAr')
      .populate('brand', 'name nameAr logo')
      .populate('reviews.user', 'name avatar');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Increment views
    product.views += 1;
    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single product - MUST be after /cards/list
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name nameAr')
      .populate('brand', 'name nameAr logo')
      .populate('reviews.user', 'name avatar');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Increment views
    product.views += 1;
    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create product (Admin only)
router.post('/', protect, admin, async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update product (Admin only)
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete product (Admin only)
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

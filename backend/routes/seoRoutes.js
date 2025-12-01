import express from 'express';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { protect, admin } from '../middleware/auth.js';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Generate sitemap
router.get('/sitemap.xml', async (req, res) => {
  try {
    const baseUrl = process.env.FRONTEND_URL || 'http://localhost:4173';
    
    const products = await Product.find({ active: true }).select('_id updatedAt');
    const categories = await Category.find({ active: true }).select('_id updatedAt');

    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/products</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`;

    // Add categories
    categories.forEach(category => {
      sitemap += `
  <url>
    <loc>${baseUrl}/products?category=${category._id}</loc>
    <lastmod>${category.updatedAt.toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
    });

    // Add products
    products.forEach(product => {
      sitemap += `
  <url>
    <loc>${baseUrl}/product/${product._id}</loc>
    <lastmod>${product.updatedAt.toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`;
    });

    sitemap += '\n</urlset>';

    res.setHeader('Content-Type', 'application/xml');
    res.send(sitemap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Generate robots.txt
router.get('/robots.txt', async (req, res) => {
  try {
    const baseUrl = process.env.FRONTEND_URL || 'http://localhost:4173';
    const robots = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Sitemap: ${baseUrl}/api/seo/sitemap.xml`;

    res.setHeader('Content-Type', 'text/plain');
    res.send(robots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get SEO data for a page
router.get('/page/:type/:id', async (req, res) => {
  try {
    const { type, id } = req.params;
    let seoData = {};

    if (type === 'product') {
      const product = await Product.findById(id)
        .populate('category', 'nameAr')
        .populate('brand', 'nameAr');

      if (product) {
        seoData = {
          title: `${product.nameAr} - متجر الأحذية`,
          description: product.descriptionAr || product.description || '',
          keywords: `${product.nameAr}, ${product.brand?.nameAr}, أحذية`,
          image: product.images[0] || '',
          url: `${process.env.FRONTEND_URL || 'http://localhost:4173'}/product/${id}`
        };
      }
    } else if (type === 'category') {
      const category = await Category.findById(id);
      if (category) {
        seoData = {
          title: `${category.nameAr} - متجر الأحذية`,
          description: category.descriptionAr || category.description || '',
          keywords: `${category.nameAr}, أحذية`,
          url: `${process.env.FRONTEND_URL || 'http://localhost:4173'}/products?category=${id}`
        };
      }
    }

    res.json(seoData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


import express from 'express';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Supported languages
const languages = {
  ar: {
    name: 'العربية',
    code: 'ar',
    dir: 'rtl'
  },
  en: {
    name: 'English',
    code: 'en',
    dir: 'ltr'
  }
};

// Get available languages
router.get('/', async (req, res) => {
  res.json({ languages });
});

// Get translations
router.get('/translations/:lang', async (req, res) => {
  try {
    const { lang } = req.params;
    
    // Basic translations (can be moved to database)
    const translations = {
      ar: {
        'home': 'الرئيسية',
        'products': 'المنتجات',
        'cart': 'السلة',
        'checkout': 'الدفع',
        'login': 'تسجيل الدخول',
        'register': 'إنشاء حساب',
        'search': 'بحث',
        'add_to_cart': 'أضف للسلة',
        'price': 'السعر',
        'discount': 'خصم',
        'total': 'الإجمالي'
      },
      en: {
        'home': 'Home',
        'products': 'Products',
        'cart': 'Cart',
        'checkout': 'Checkout',
        'login': 'Login',
        'register': 'Register',
        'search': 'Search',
        'add_to_cart': 'Add to Cart',
        'price': 'Price',
        'discount': 'Discount',
        'total': 'Total'
      }
    };

    res.json({ 
      lang,
      translations: translations[lang] || translations.en
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;


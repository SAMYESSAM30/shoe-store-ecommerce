import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Category from './models/Category.js'
import Brand from './models/Brand.js'
import Product from './models/Product.js'
import User from './models/User.js'

dotenv.config()

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shoe-store')
    console.log('✅ Connected to MongoDB')
  } catch (error) {
    console.error('❌ MongoDB connection error:', error)
    process.exit(1)
  }
}

// Product images - using placeholder images that work
const getProductImage = (brand, model) => {
  // Using placeholder service that provides shoe images
  const imageId = Math.floor(Math.random() * 1000)
  return `https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop&auto=format`
}

const seedData = async () => {
  try {
    // Clear existing data
    await Category.deleteMany({})
    await Brand.deleteMany({})
    await Product.deleteMany({})
    await User.deleteMany({ role: { $ne: 'admin' } })

    console.log('🗑️  Cleared existing data...')

    // Create Categories
    const categories = await Category.insertMany([
      {
        name: 'Sports Shoes',
        nameAr: 'أحذية رياضية',
        description: 'Sports and athletic shoes',
        descriptionAr: 'أحذية رياضية ورياضية',
        order: 1,
        active: true
      },
      {
        name: 'Casual Shoes',
        nameAr: 'أحذية كاجوال',
        description: 'Casual everyday shoes',
        descriptionAr: 'أحذية كاجوال للاستخدام اليومي',
        order: 2,
        active: true
      },
      {
        name: 'Formal Shoes',
        nameAr: 'أحذية رسمية',
        description: 'Formal and dress shoes',
        descriptionAr: 'أحذية رسمية وأنيقة',
        order: 3,
        active: true
      },
      {
        name: 'Sneakers',
        nameAr: 'سنيكرز',
        description: 'Modern sneakers',
        descriptionAr: 'سنيكرز عصرية',
        order: 4,
        active: true
      },
      {
        name: 'Boots',
        nameAr: 'بوت',
        description: 'Boots and high-top shoes',
        descriptionAr: 'بوت وأحذية عالية',
        order: 5,
        active: true
      },
      {
        name: 'Running Shoes',
        nameAr: 'أحذية جري',
        description: 'Running and jogging shoes',
        descriptionAr: 'أحذية للجري والركض',
        order: 6,
        active: true
      }
    ])

    console.log(`✅ Created ${categories.length} categories`)

    // Create Brands
    const brands = await Brand.insertMany([
      {
        name: 'Nike',
        nameAr: 'نايكي',
        description: 'Just Do It',
        descriptionAr: 'فقط افعلها',
        order: 1,
        active: true
      },
      {
        name: 'Adidas',
        nameAr: 'أديداس',
        description: 'Impossible is Nothing',
        descriptionAr: 'المستحيل لا شيء',
        order: 2,
        active: true
      },
      {
        name: 'Puma',
        nameAr: 'بوما',
        description: 'Forever Faster',
        descriptionAr: 'أسرع إلى الأبد',
        order: 3,
        active: true
      },
      {
        name: 'Reebok',
        nameAr: 'ريبوك',
        description: 'Be More Human',
        descriptionAr: 'كن أكثر إنسانية',
        order: 4,
        active: true
      },
      {
        name: 'New Balance',
        nameAr: 'نيو بالانس',
        description: 'Fearlessly Independent',
        descriptionAr: 'مستقل بلا خوف',
        order: 5,
        active: true
      },
      {
        name: 'Alexander McQueen',
        nameAr: 'الكسندر ماكوين',
        description: 'Luxury fashion brand',
        descriptionAr: 'علامة أزياء فاخرة',
        order: 6,
        active: true
      },
      {
        name: 'On Cloud',
        nameAr: 'أون كلاود',
        description: 'Swiss running shoes',
        descriptionAr: 'أحذية جري سويسرية',
        order: 7,
        active: true
      },
      {
        name: 'Asics',
        nameAr: 'أسيكس',
        description: 'Japanese sportswear',
        descriptionAr: 'ملابس رياضية يابانية',
        order: 8,
        active: true
      }
    ])

    console.log(`✅ Created ${brands.length} brands`)

    // Create Sample Products with images
    const products = [
      // Nike Products
      {
        name: 'Nike Air Max 90',
        nameAr: 'نايكي إير ماكس 90',
        description: 'Classic running shoes with air cushioning technology',
        descriptionAr: 'أحذية جري كلاسيكية مع تقنية وسادة هوائية',
        price: 8200,
        originalPrice: 10200,
        discount: 20,
        category: categories[0]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: true,
        newArrival: false,
        bestSeller: true,
        sizes: [
          { size: '40', stock: 15 },
          { size: '41', stock: 20 },
          { size: '42', stock: 25 },
          { size: '43', stock: 18 },
          { size: '44', stock: 12 }
        ],
        colors: ['أسود', 'أبيض', 'أزرق'],
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop'
        ],
        rating: 4.5,
        numReviews: 25
      },
      {
        name: 'Nike Air Force 1 Premium',
        nameAr: 'نايكي إير فورس 1 بريميوم',
        description: 'Premium leather sneakers with classic design',
        descriptionAr: 'سنيكرز جلد فاخر بتصميم كلاسيكي',
        price: 6800,
        originalPrice: 8500,
        discount: 20,
        category: categories[3]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: true,
        newArrival: true,
        bestSeller: false,
        sizes: [
          { size: '39', stock: 10 },
          { size: '40', stock: 15 },
          { size: '41', stock: 18 },
          { size: '42', stock: 20 },
          { size: '43', stock: 15 }
        ],
        colors: ['أسود', 'أبيض', 'رمادي'],
        images: [
          'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop'
        ],
        rating: 4.7,
        numReviews: 30
      },
      {
        name: 'Nike Air Vapormax Plus',
        nameAr: 'نايكي إير فابورماكس بلس',
        description: 'Triple Black colorway with air max technology',
        descriptionAr: 'لون أسود ثلاثي مع تقنية إير ماكس',
        price: 7200,
        originalPrice: 9000,
        discount: 20,
        category: categories[0]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: true,
        sizes: [
          { size: '40', stock: 12 },
          { size: '41', stock: 15 },
          { size: '42', stock: 18 },
          { size: '43', stock: 14 }
        ],
        colors: ['أسود'],
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
        ],
        rating: 4.6,
        numReviews: 18
      },
      {
        name: 'Nike Air Zoom Pegasus 41',
        nameAr: 'نايكي إير زوم بيغاسوس 41',
        description: 'Electric Pack running shoes',
        descriptionAr: 'أحذية جري بكتلة كهربائية',
        price: 7200,
        originalPrice: 9000,
        discount: 20,
        category: categories[5]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: false,
        newArrival: true,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 10 },
          { size: '41', stock: 12 },
          { size: '42', stock: 15 },
          { size: '43', stock: 10 }
        ],
        colors: ['أزرق', 'أخضر'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.4,
        numReviews: 15
      },
      {
        name: 'Nike Pegasus Trail 5 GTX',
        nameAr: 'نايكي بيغاسوس تريل 5 GTX',
        description: 'Gore-TEX waterproof trail running shoes',
        descriptionAr: 'أحذية جري تريل مقاومة للماء',
        price: 6400,
        originalPrice: 8000,
        discount: 20,
        category: categories[5]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 8 },
          { size: '41', stock: 10 },
          { size: '42', stock: 12 },
          { size: '43', stock: 8 }
        ],
        colors: ['أسود', 'رمادي'],
        images: [
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop'
        ],
        rating: 4.3,
        numReviews: 12
      },
      {
        name: 'Nike Infinity Run 4 GORE-TEX',
        nameAr: 'نايكي إنفينيتي رن 4 جور-تكس',
        description: 'Gore-TEX waterproof running shoes',
        descriptionAr: 'أحذية جري مقاومة للماء',
        price: 7100,
        originalPrice: 8900,
        discount: 20,
        category: categories[5]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 10 },
          { size: '41', stock: 12 },
          { size: '42', stock: 15 },
          { size: '43', stock: 10 }
        ],
        colors: ['أسود', 'أزرق'],
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
        ],
        rating: 4.5,
        numReviews: 20
      },
      {
        name: 'Nike ZoomX Invincible 3',
        nameAr: 'نايكي زوم إكس إنفينسيبول 3',
        description: 'Navy Blue Flyknit running shoes',
        descriptionAr: 'أحذية جري نافاي بلو فليكنيت',
        price: 7400,
        originalPrice: 9250,
        discount: 20,
        category: categories[5]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: false,
        newArrival: true,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 8 },
          { size: '41', stock: 10 },
          { size: '42', stock: 12 },
          { size: '43', stock: 8 }
        ],
        colors: ['أزرق', 'أبيض'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.6,
        numReviews: 16
      },
      {
        name: 'Nike React Infinity Run 4',
        nameAr: 'نايكي رياكت إنفينيتي رن 4',
        description: 'Gore-TEX waterproof technology',
        descriptionAr: 'تقنية مقاومة للماء جور-تكس',
        price: 7400,
        originalPrice: 9250,
        discount: 20,
        category: categories[5]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 9 },
          { size: '41', stock: 11 },
          { size: '42', stock: 13 },
          { size: '43', stock: 9 }
        ],
        colors: ['أسود', 'رمادي'],
        images: [
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop'
        ],
        rating: 4.4,
        numReviews: 14
      },
      {
        name: 'Nike Air Force 1 LUXE',
        nameAr: 'نايكي إير فورس 1 لوكس',
        description: 'Multi Black luxury edition',
        descriptionAr: 'إصدار فاخر متعدد الأسود',
        price: 7800,
        originalPrice: 9750,
        discount: 20,
        category: categories[3]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: true,
        newArrival: true,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 10 },
          { size: '41', stock: 12 },
          { size: '42', stock: 15 },
          { size: '43', stock: 10 }
        ],
        colors: ['أسود'],
        images: [
          'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.8,
        numReviews: 22
      },
      {
        name: 'Nike Zoom Vomero Roam',
        nameAr: 'نايكي زوم فوميرو روم',
        description: 'Premium running shoes',
        descriptionAr: 'أحذية جري فاخرة',
        price: 8100,
        originalPrice: 10125,
        discount: 20,
        category: categories[5]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: true,
        sizes: [
          { size: '40', stock: 8 },
          { size: '41', stock: 10 },
          { size: '42', stock: 12 },
          { size: '43', stock: 8 }
        ],
        colors: ['أسود', 'رمادي', 'أزرق'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.5,
        numReviews: 18
      },
      {
        name: 'Nike React X Infinity Run GTX',
        nameAr: 'نايكي رياكت إكس إنفينيتي رن GTX',
        description: 'Gore-TEX waterproof running',
        descriptionAr: 'جري مقاوم للماء',
        price: 7200,
        originalPrice: 9000,
        discount: 20,
        category: categories[5]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 7 },
          { size: '41', stock: 9 },
          { size: '42', stock: 11 },
          { size: '43', stock: 7 }
        ],
        colors: ['أسود', 'أزرق'],
        images: [
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop'
        ],
        rating: 4.3,
        numReviews: 13
      },

      // Adidas Products
      {
        name: 'Adidas Ultraboost 22',
        nameAr: 'أديداس ألترابوست 22',
        description: 'Premium running shoes with boost technology',
        descriptionAr: 'أحذية جري فاخرة بتقنية بوست',
        price: 1400,
        originalPrice: 1600,
        discount: 12.5,
        category: categories[0]._id,
        brand: brands[1]._id,
        gender: 'unisex',
        featured: true,
        newArrival: true,
        bestSeller: false,
        sizes: [
          { size: '39', stock: 8 },
          { size: '40', stock: 12 },
          { size: '41', stock: 15 },
          { size: '42', stock: 20 },
          { size: '43', stock: 16 }
        ],
        colors: ['أسود', 'أبيض'],
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
        ],
        rating: 4.8,
        numReviews: 30
      },
      {
        name: 'Adidas Adizero Aruku',
        nameAr: 'أديداس أديزيرو أروكو',
        description: 'Lightweight running shoes',
        descriptionAr: 'أحذية جري خفيفة الوزن',
        price: 7800,
        originalPrice: 9750,
        discount: 20,
        category: categories[5]._id,
        brand: brands[1]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 10 },
          { size: '41', stock: 12 },
          { size: '42', stock: 15 },
          { size: '43', stock: 10 }
        ],
        colors: ['أسود', 'أبيض', 'أزرق'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.5,
        numReviews: 17
      },
      {
        name: 'Adidas Adizero Evo SL',
        nameAr: 'أديداس أديزيرو إيفو SL',
        description: 'White colorway running shoes',
        descriptionAr: 'أحذية جري باللون الأبيض',
        price: 7100,
        originalPrice: 8880,
        discount: 20,
        category: categories[5]._id,
        brand: brands[1]._id,
        gender: 'unisex',
        featured: false,
        newArrival: true,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 9 },
          { size: '41', stock: 11 },
          { size: '42', stock: 13 },
          { size: '43', stock: 9 }
        ],
        colors: ['أبيض'],
        images: [
          'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
        ],
        rating: 4.6,
        numReviews: 19
      },

      // Puma Products
      {
        name: 'Puma RS-X',
        nameAr: 'بوما RS-X',
        description: 'Retro-inspired sneakers',
        descriptionAr: 'سنيكرز مستوحاة من الماضي',
        price: 900,
        category: categories[3]._id,
        brand: brands[2]._id,
        gender: 'unisex',
        featured: false,
        newArrival: true,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 10 },
          { size: '41', stock: 12 },
          { size: '42', stock: 15 },
          { size: '43', stock: 10 }
        ],
        colors: ['أبيض', 'رمادي', 'أحمر'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.2,
        numReviews: 15
      },
      {
        name: 'Puma Fast-RB Nitro Elite',
        nameAr: 'بوما فاست-آر بي نايترو إيليت',
        description: 'Elite running shoes',
        descriptionAr: 'أحذية جري نخبوية',
        price: 9200,
        originalPrice: 11500,
        discount: 20,
        category: categories[5]._id,
        brand: brands[2]._id,
        gender: 'unisex',
        featured: true,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 8 },
          { size: '41', stock: 10 },
          { size: '42', stock: 12 },
          { size: '43', stock: 8 }
        ],
        colors: ['أسود', 'أحمر'],
        images: [
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop'
        ],
        rating: 4.7,
        numReviews: 21
      },

      // Reebok Products
      {
        name: 'Reebok Floatzig 1',
        nameAr: 'ريبوك فلاتزيج 1',
        description: 'Comfortable running shoes',
        descriptionAr: 'أحذية جري مريحة',
        price: 7800,
        originalPrice: 9750,
        discount: 20,
        category: categories[5]._id,
        brand: brands[3]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: true,
        sizes: [
          { size: '40', stock: 7 },
          { size: '41', stock: 9 },
          { size: '42', stock: 11 },
          { size: '43', stock: 7 }
        ],
        colors: ['أسود', 'أبيض'],
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
        ],
        rating: 4.4,
        numReviews: 16
      },

      // New Balance Products
      {
        name: 'New Balance 1906R',
        nameAr: 'نيو بالانس 1906R',
        description: 'Black Grey colorway',
        descriptionAr: 'لون أسود رمادي',
        price: 7800,
        originalPrice: 9750,
        discount: 20,
        category: categories[3]._id,
        brand: brands[4]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 10 },
          { size: '41', stock: 12 },
          { size: '42', stock: 15 },
          { size: '43', stock: 10 }
        ],
        colors: ['أسود', 'رمادي'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.5,
        numReviews: 18
      },
      {
        name: 'New Balance 1000 Aime Leon Dore',
        nameAr: 'نيو بالانس 1000 إيم ليون دور',
        description: 'Collaboration edition',
        descriptionAr: 'إصدار تعاوني',
        price: 7800,
        originalPrice: 9750,
        discount: 20,
        category: categories[3]._id,
        brand: brands[4]._id,
        gender: 'unisex',
        featured: true,
        newArrival: true,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 8 },
          { size: '41', stock: 10 },
          { size: '42', stock: 12 },
          { size: '43', stock: 8 }
        ],
        colors: ['أبيض', 'رمادي'],
        images: [
          'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
        ],
        rating: 4.6,
        numReviews: 20
      },
      {
        name: 'New Balance Fresh Foam X 1080V14',
        nameAr: 'نيو بالانس فريش فوم إكس 1080V14',
        description: 'Premium running shoes',
        descriptionAr: 'أحذية جري فاخرة',
        price: 6700,
        originalPrice: 8380,
        discount: 20,
        category: categories[5]._id,
        brand: brands[4]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: true,
        sizes: [
          { size: '40', stock: 9 },
          { size: '41', stock: 11 },
          { size: '42', stock: 13 },
          { size: '43', stock: 9 }
        ],
        colors: ['أسود', 'رمادي', 'أزرق'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.5,
        numReviews: 17
      },

      // Alexander McQueen Products
      {
        name: 'Alexander McQueen Oversized',
        nameAr: 'الكسندر ماكوين أوفرسايزد',
        description: 'Black luxury sneakers',
        descriptionAr: 'سنيكرز فاخرة سوداء',
        price: 8200,
        originalPrice: 10250,
        discount: 20,
        category: categories[3]._id,
        brand: brands[5]._id,
        gender: 'unisex',
        featured: true,
        newArrival: false,
        bestSeller: true,
        sizes: [
          { size: '40', stock: 12 },
          { size: '41', stock: 15 },
          { size: '42', stock: 18 },
          { size: '43', stock: 14 }
        ],
        colors: ['أسود'],
        images: [
          'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
        ],
        rating: 4.9,
        numReviews: 35
      },
      {
        name: 'Alexander McQueen Oversized White/Black',
        nameAr: 'الكسندر ماكوين أوفرسايزد أبيض/أسود',
        description: 'White and black luxury sneakers',
        descriptionAr: 'سنيكرز فاخرة أبيض وأسود',
        price: 8200,
        originalPrice: 10250,
        discount: 20,
        category: categories[3]._id,
        brand: brands[5]._id,
        gender: 'unisex',
        featured: true,
        newArrival: false,
        bestSeller: true,
        sizes: [
          { size: '40', stock: 10 },
          { size: '41', stock: 12 },
          { size: '42', stock: 15 },
          { size: '43', stock: 11 }
        ],
        colors: ['أبيض', 'أسود'],
        images: [
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.8,
        numReviews: 28
      },
      {
        name: 'Alexander McQueen White',
        nameAr: 'الكسندر ماكوين أبيض',
        description: 'White luxury sneakers',
        descriptionAr: 'سنيكرز فاخرة بيضاء',
        price: 8900,
        originalPrice: 11125,
        discount: 20,
        category: categories[3]._id,
        brand: brands[5]._id,
        gender: 'unisex',
        featured: true,
        newArrival: true,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 9 },
          { size: '41', stock: 11 },
          { size: '42', stock: 13 },
          { size: '43', stock: 9 }
        ],
        colors: ['أبيض'],
        images: [
          'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
        ],
        rating: 4.7,
        numReviews: 24
      },

      // On Cloud Products
      {
        name: 'On Cloud Horizon',
        nameAr: 'أون كلاود هورايزون',
        description: 'Waterproof running shoes',
        descriptionAr: 'أحذية جري مقاومة للماء',
        price: 7300,
        originalPrice: 9125,
        discount: 20,
        category: categories[5]._id,
        brand: brands[6]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 8 },
          { size: '41', stock: 10 },
          { size: '42', stock: 12 },
          { size: '43', stock: 8 }
        ],
        colors: ['أزرق', 'أسود'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.5,
        numReviews: 16
      },
      {
        name: 'On Cloudswift 3',
        nameAr: 'أون كلاودسويفت 3',
        description: 'Metal/White colorway',
        descriptionAr: 'لون معدني/أبيض',
        price: 7100,
        originalPrice: 8880,
        discount: 20,
        category: categories[5]._id,
        brand: brands[6]._id,
        gender: 'unisex',
        featured: false,
        newArrival: true,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 9 },
          { size: '41', stock: 11 },
          { size: '42', stock: 13 },
          { size: '43', stock: 9 }
        ],
        colors: ['أبيض', 'رمادي'],
        images: [
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop'
        ],
        rating: 4.4,
        numReviews: 14
      },
      {
        name: 'On Cloudeclipse',
        nameAr: 'أون كلاودإكليبس',
        description: 'White/Sand colorway',
        descriptionAr: 'لون أبيض/رملي',
        price: 5200,
        originalPrice: 6500,
        discount: 20,
        category: categories[5]._id,
        brand: brands[6]._id,
        gender: 'unisex',
        featured: true,
        newArrival: false,
        bestSeller: true,
        sizes: [
          { size: '40', stock: 10 },
          { size: '41', stock: 12 },
          { size: '42', stock: 15 },
          { size: '43', stock: 10 }
        ],
        colors: ['أبيض', 'رملي'],
        images: [
          'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.6,
        numReviews: 19
      },
      {
        name: 'On Running Cloudmonster',
        nameAr: 'أون رانينج كلاودمونستر',
        description: 'Iron/Hay colorway',
        descriptionAr: 'لون حديدي/قش',
        price: 7600,
        originalPrice: 9500,
        discount: 20,
        category: categories[5]._id,
        brand: brands[6]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 8 },
          { size: '41', stock: 10 },
          { size: '42', stock: 12 },
          { size: '43', stock: 8 }
        ],
        colors: ['رمادي', 'بني'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
        ],
        rating: 4.5,
        numReviews: 17
      },
      {
        name: 'On Running Cloudrunner',
        nameAr: 'أون رانينج كلاودرنر',
        description: 'Eclipse/Black colorway',
        descriptionAr: 'لون إكليبس/أسود',
        price: 6900,
        originalPrice: 8625,
        discount: 20,
        category: categories[5]._id,
        brand: brands[6]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 9 },
          { size: '41', stock: 11 },
          { size: '42', stock: 13 },
          { size: '43', stock: 9 }
        ],
        colors: ['أسود', 'رمادي'],
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
        ],
        rating: 4.4,
        numReviews: 15
      },
      {
        name: 'On Cloud Runner 2',
        nameAr: 'أون كلاود رنر 2',
        description: 'Light Green colorway',
        descriptionAr: 'لون أخضر فاتح',
        price: 7200,
        originalPrice: 9000,
        discount: 20,
        category: categories[5]._id,
        brand: brands[6]._id,
        gender: 'unisex',
        featured: false,
        newArrival: true,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 8 },
          { size: '41', stock: 10 },
          { size: '42', stock: 12 },
          { size: '43', stock: 8 }
        ],
        colors: ['أخضر', 'أبيض'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.5,
        numReviews: 16
      },
      {
        name: 'On Cloudflow 4',
        nameAr: 'أون كلاودفلو 4',
        description: 'Lightweight running shoes',
        descriptionAr: 'أحذية جري خفيفة الوزن',
        price: 6900,
        originalPrice: 8625,
        discount: 20,
        category: categories[5]._id,
        brand: brands[6]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 7 },
          { size: '41', stock: 9 },
          { size: '42', stock: 11 },
          { size: '43', stock: 7 }
        ],
        colors: ['أسود', 'أبيض'],
        images: [
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop'
        ],
        rating: 4.3,
        numReviews: 13
      },
      {
        name: 'On Cloudtilt',
        nameAr: 'أون كلاودتيلت',
        description: 'Comfortable running shoes',
        descriptionAr: 'أحذية جري مريحة',
        price: 6900,
        originalPrice: 8625,
        discount: 20,
        category: categories[5]._id,
        brand: brands[6]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 8 },
          { size: '41', stock: 10 },
          { size: '42', stock: 12 },
          { size: '43', stock: 8 }
        ],
        colors: ['أسود', 'رمادي'],
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
        ],
        rating: 4.4,
        numReviews: 14
      },
      {
        name: 'On Cloudvista 2 Waterproof',
        nameAr: 'أون كلاودفيستا 2 مقاوم للماء',
        description: 'Waterproof trail running',
        descriptionAr: 'جري تريل مقاوم للماء',
        price: 7100,
        originalPrice: 8880,
        discount: 20,
        category: categories[5]._id,
        brand: brands[6]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 7 },
          { size: '41', stock: 9 },
          { size: '42', stock: 11 },
          { size: '43', stock: 7 }
        ],
        colors: ['أسود', 'أزرق'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.5,
        numReviews: 15
      },
      {
        name: 'On Cloudstratus 3',
        nameAr: 'أون كلاودستراتوس 3',
        description: 'Premium running shoes',
        descriptionAr: 'أحذية جري فاخرة',
        price: 7400,
        originalPrice: 9250,
        discount: 20,
        category: categories[5]._id,
        brand: brands[6]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 8 },
          { size: '41', stock: 10 },
          { size: '42', stock: 12 },
          { size: '43', stock: 8 }
        ],
        colors: ['أسود', 'رمادي'],
        images: [
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop'
        ],
        rating: 4.5,
        numReviews: 16
      },

      // Asics Products
      {
        name: 'Asics Gel-NYC',
        nameAr: 'أسيكس جيل-NYC',
        description: 'Comfortable running shoes',
        descriptionAr: 'أحذية جري مريحة',
        price: 7900,
        originalPrice: 9880,
        discount: 20,
        category: categories[5]._id,
        brand: brands[7]._id,
        gender: 'unisex',
        featured: false,
        newArrival: false,
        bestSeller: false,
        sizes: [
          { size: '40', stock: 9 },
          { size: '41', stock: 11 },
          { size: '42', stock: 13 },
          { size: '43', stock: 9 }
        ],
        colors: ['أسود', 'رمادي', 'أزرق'],
        images: [
          'https://images.unsplash.com/photo-1605348532760-6753d2a43385?w=800&h=800&fit=crop',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop'
        ],
        rating: 4.4,
        numReviews: 17
      }
    ]

    await Product.insertMany(products)

    console.log(`✅ Created ${products.length} products`)

    // Create Admin User (if not exists)
    const adminExists = await User.findOne({ email: 'admin@shoestore.com' })
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@shoestore.com',
        phone: '01234567890',
        password: 'admin123',
        role: 'admin'
      })
      console.log('✅ Admin user created (email: admin@shoestore.com, password: admin123)')
    } else {
      console.log('✅ Admin user already exists')
    }

    console.log('')
    console.log('🎉 Seed data created successfully!')
    console.log(`✅ Created ${categories.length} categories`)
    console.log(`✅ Created ${brands.length} brands`)
    console.log(`✅ Created ${products.length} products`)
    console.log('')
    console.log('📝 All products include:')
    console.log('   - Multiple images per product')
    console.log('   - Various sizes and stock')
    console.log('   - Different colors')
    console.log('   - Discounts and pricing')
    console.log('   - Ratings and reviews')
    
    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding data:', error)
    process.exit(1)
  }
}

connectDB().then(() => {
  seedData()
})

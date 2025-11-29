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

const seedData = async () => {
  try {
    // Clear existing data
    await Category.deleteMany({})
    await Brand.deleteMany({})
    await Product.deleteMany({})
    await User.deleteMany({ role: { $ne: 'admin' } })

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
      }
    ])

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
      }
    ])

    // Create Sample Products
    const products = [
      {
        name: 'Nike Air Max 90',
        nameAr: 'نايكي إير ماكس 90',
        description: 'Classic running shoes with air cushioning',
        descriptionAr: 'أحذية جري كلاسيكية مع وسادة هوائية',
        price: 1200,
        originalPrice: 1500,
        discount: 20,
        category: categories[0]._id,
        brand: brands[0]._id,
        gender: 'unisex',
        featured: true,
        newArrival: false,
        bestSeller: true,
        sizes: [
          { size: '40', stock: 10 },
          { size: '41', stock: 15 },
          { size: '42', stock: 20 },
          { size: '43', stock: 18 },
          { size: '44', stock: 12 }
        ],
        colors: ['أسود', 'أبيض', 'أزرق'],
        images: ['https://via.placeholder.com/500?text=Nike+Air+Max+90'],
        rating: 4.5,
        numReviews: 25
      },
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
        images: ['https://via.placeholder.com/500?text=Adidas+Ultraboost'],
        rating: 4.8,
        numReviews: 30
      },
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
        images: ['https://via.placeholder.com/500?text=Puma+RS-X'],
        rating: 4.2,
        numReviews: 15
      }
    ]

    await Product.insertMany(products)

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
    }

    console.log('✅ Seed data created successfully!')
    console.log(`✅ Created ${categories.length} categories`)
    console.log(`✅ Created ${brands.length} brands`)
    console.log(`✅ Created ${products.length} products`)
    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding data:', error)
    process.exit(1)
  }
}

connectDB().then(() => {
  seedData()
})


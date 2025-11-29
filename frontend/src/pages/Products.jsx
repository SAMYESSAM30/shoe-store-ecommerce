import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'
import ProductCard from '../components/ProductCard'
import { FiFilter, FiX } from 'react-icons/fi'

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    gender: searchParams.get('gender') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    search: searchParams.get('search') || '',
    featured: searchParams.get('featured') || '',
    newArrival: searchParams.get('newArrival') || '',
    bestSeller: searchParams.get('bestSeller') || '',
    sort: searchParams.get('sort') || 'newest'
  })
  const [showFilters, setShowFilters] = useState(false)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    fetchCategories()
    fetchBrands()
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [filters, page])

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get('/api/categories')
      setCategories(data)
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const fetchBrands = async () => {
    try {
      const { data } = await axios.get('/api/brands')
      setBrands(data)
    } catch (error) {
      console.error('Error fetching brands:', error)
    }
  }

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      Object.keys(filters).forEach(key => {
        if (filters[key]) params.append(key, filters[key])
      })
      params.append('page', page)

      const { data } = await axios.get(`/api/products?${params.toString()}`)
      setProducts(data.products)
      setTotalPages(data.totalPages)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setPage(1)
    const newParams = new URLSearchParams()
    Object.keys({ ...filters, [key]: value }).forEach(k => {
      if ({ ...filters, [key]: value }[k]) {
        newParams.append(k, { ...filters, [key]: value }[k])
      }
    })
    setSearchParams(newParams)
  }

  const clearFilters = () => {
    const clearedFilters = {
      category: '',
      brand: '',
      gender: '',
      minPrice: '',
      maxPrice: '',
      search: '',
      featured: '',
      newArrival: '',
      bestSeller: '',
      sort: 'newest'
    }
    setFilters(clearedFilters)
    setPage(1)
    setSearchParams({})
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <motion.aside
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-64 bg-white p-6 rounded-lg shadow-md h-fit sticky top-24`}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">الفلاتر</h2>
            <button
              onClick={() => setShowFilters(false)}
              className="md:hidden"
            >
              <FiX size={20} />
            </button>
          </div>

          <div className="space-y-6">
            {/* Search */}
            <div>
              <label className="block text-sm font-semibold mb-2">البحث</label>
              <input
                type="text"
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                placeholder="ابحث..."
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold mb-2">الفئة</label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="">الكل</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat._id}>{cat.nameAr}</option>
                ))}
              </select>
            </div>

            {/* Brand */}
            <div>
              <label className="block text-sm font-semibold mb-2">العلامة التجارية</label>
              <select
                value={filters.brand}
                onChange={(e) => handleFilterChange('brand', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="">الكل</option>
                {brands.map(brand => (
                  <option key={brand._id} value={brand._id}>{brand.nameAr}</option>
                ))}
              </select>
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-semibold mb-2">النوع</label>
              <select
                value={filters.gender}
                onChange={(e) => handleFilterChange('gender', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="">الكل</option>
                <option value="men">رجالي</option>
                <option value="women">نسائي</option>
                <option value="kids">أطفال</option>
                <option value="unisex">للجنسين</option>
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-semibold mb-2">السعر</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  placeholder="من"
                  className="w-full px-4 py-2 border rounded-lg"
                />
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  placeholder="إلى"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-semibold mb-2">ترتيب حسب</label>
              <select
                value={filters.sort}
                onChange={(e) => handleFilterChange('sort', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="newest">الأحدث</option>
                <option value="price-low">السعر: منخفض إلى عالي</option>
                <option value="price-high">السعر: عالي إلى منخفض</option>
                <option value="rating">التقييم</option>
              </select>
            </div>

            <button
              onClick={clearFilters}
              className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              مسح الفلاتر
            </button>
          </div>
        </motion.aside>

        {/* Products Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={() => setShowFilters(true)}
              className="md:hidden flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg"
            >
              <FiFilter />
              فلاتر
            </button>
            <h1 className="text-2xl font-bold">المنتجات</h1>
            <div className="text-gray-600">
              {products.length} منتج
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">لا توجد منتجات</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product, index) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 border rounded-lg disabled:opacity-50"
                  >
                    السابق
                  </button>
                  <span className="px-4 py-2">
                    صفحة {page} من {totalPages}
                  </span>
                  <button
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-4 py-2 border rounded-lg disabled:opacity-50"
                  >
                    التالي
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Products


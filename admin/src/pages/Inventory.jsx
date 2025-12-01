import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { FiAlertCircle, FiPackage, FiEdit, FiSearch } from 'react-icons/fi'
import { toast } from 'react-hot-toast'

const Inventory = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all') // all, low, out

  useEffect(() => {
    fetchProducts()
  }, [filter])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const { data } = await axios.get('/api/products?limit=1000')
      setProducts(data.products || data)
    } catch (error) {
      toast.error('فشل تحميل المنتجات')
    } finally {
      setLoading(false)
    }
  }

  const getTotalStock = (product) => {
    return product.sizes?.reduce((sum, size) => sum + size.stock, 0) || 0
  }

  const filteredProducts = products.filter(product => {
    const totalStock = getTotalStock(product)
    const matchesSearch = 
      product.nameAr?.toLowerCase().includes(search.toLowerCase()) ||
      product.name?.toLowerCase().includes(search.toLowerCase())
    
    if (filter === 'low') return matchesSearch && totalStock > 0 && totalStock < 10
    if (filter === 'out') return matchesSearch && totalStock === 0
    return matchesSearch
  })

  const lowStockProducts = products.filter(p => {
    const stock = getTotalStock(p)
    return stock > 0 && stock < 10
  })

  const outOfStockProducts = products.filter(p => getTotalStock(p) === 0)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">المخزون</h1>
        <div className="flex gap-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="all">جميع المنتجات</option>
            <option value="low">مخزون منخفض</option>
            <option value="out">نفد من المخزون</option>
          </select>
        </div>
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-yellow-50 border border-yellow-200 rounded-lg p-6"
        >
          <div className="flex items-center gap-3">
            <FiAlertCircle className="text-yellow-600" size={24} />
            <div>
              <p className="text-sm text-gray-600">مخزون منخفض</p>
              <p className="text-2xl font-bold text-yellow-600">{lowStockProducts.length}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-red-50 border border-red-200 rounded-lg p-6"
        >
          <div className="flex items-center gap-3">
            <FiPackage className="text-red-600" size={24} />
            <div>
              <p className="text-sm text-gray-600">نفد من المخزون</p>
              <p className="text-2xl font-bold text-red-600">{outOfStockProducts.length}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-green-50 border border-green-200 rounded-lg p-6"
        >
          <div className="flex items-center gap-3">
            <FiPackage className="text-green-600" size={24} />
            <div>
              <p className="text-sm text-gray-600">إجمالي المنتجات</p>
              <p className="text-2xl font-bold text-green-600">{products.length}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <FiSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث عن منتج..."
            className="w-full md:w-96 px-4 py-2 pr-10 border rounded-lg"
          />
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-right p-4">الصورة</th>
                <th className="text-right p-4">المنتج</th>
                <th className="text-right p-4">المقاسات</th>
                <th className="text-right p-4">إجمالي المخزون</th>
                <th className="text-right p-4">الحالة</th>
                <th className="text-right p-4">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => {
                const totalStock = getTotalStock(product)
                const isLowStock = totalStock > 0 && totalStock < 10
                const isOutOfStock = totalStock === 0

                return (
                  <tr key={product._id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <img
                        src={product.images[0]}
                        alt={product.nameAr}
                        className="w-16 h-16 object-cover rounded"
                      />
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-semibold">{product.nameAr}</p>
                        <p className="text-sm text-gray-500">{product.brand?.nameAr}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-2">
                        {product.sizes?.map((size) => (
                          <span
                            key={size.size}
                            className={`px-2 py-1 rounded text-xs ${
                              size.stock === 0
                                ? 'bg-red-100 text-red-600'
                                : size.stock < 5
                                ? 'bg-yellow-100 text-yellow-600'
                                : 'bg-green-100 text-green-600'
                            }`}
                          >
                            {size.size}: {size.stock}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <span
                        className={`font-bold ${
                          isOutOfStock
                            ? 'text-red-600'
                            : isLowStock
                            ? 'text-yellow-600'
                            : 'text-green-600'
                        }`}
                      >
                        {totalStock}
                      </span>
                    </td>
                    <td className="p-4">
                      {isOutOfStock ? (
                        <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm">
                          نفد
                        </span>
                      ) : isLowStock ? (
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-600 rounded-full text-sm">
                          منخفض
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
                          متوفر
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => {
                          // Navigate to edit product
                          window.location.href = `/products?edit=${product._id}`
                        }}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <FiEdit />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Inventory


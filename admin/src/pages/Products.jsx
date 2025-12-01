import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { FiEdit, FiTrash2, FiPlus, FiSearch } from 'react-icons/fi'
import { toast } from 'react-hot-toast'
import ProductModal from '../components/ProductModal'

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [viewMode, setViewMode] = useState('cards') // 'cards' or 'table'

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get('/api/products?limit=100')
      setProducts(data.products)
    } catch (error) {
      toast.error('فشل تحميل المنتجات')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) return

    try {
      await axios.delete(`/api/products/${id}`)
      toast.success('تم حذف المنتج بنجاح')
      fetchProducts()
    } catch (error) {
      toast.error('فشل حذف المنتج')
    }
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setShowModal(true)
  }

  const handleAdd = () => {
    setEditingProduct(null)
    setShowModal(true)
  }

  const filteredProducts = products.filter(product =>
    product.nameAr?.toLowerCase().includes(search.toLowerCase()) ||
    product.name?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">المنتجات</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg"
        >
          <FiPlus />
          إضافة منتج
        </motion.button>
      </div>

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

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <>
          {/* View Toggle */}
          <div className="mb-4 flex justify-end gap-2">
            <button
              onClick={() => setViewMode('table')}
              className={`px-4 py-2 rounded-lg ${viewMode === 'table' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
            >
              جدول
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`px-4 py-2 rounded-lg ${viewMode === 'cards' ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}
            >
              بطاقات
            </button>
          </div>

          {viewMode === 'cards' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow"
                >
                  <div className="relative">
                    <img
                      src={product.images[0] || '/placeholder-shoe.jpg'}
                      alt={product.nameAr}
                      className="w-full h-64 object-cover"
                    />
                    {product.discount > 0 && (
                      <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                        -{product.discount}%
                      </div>
                    )}
                    {product.featured && (
                      <div className="absolute top-3 left-3 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                        مميز
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gray-500 mb-1">{product.brand?.nameAr}</p>
                    <h3 className="font-bold text-lg mb-2 line-clamp-2">{product.nameAr}</h3>
                    <div className="mb-3">
                      {product.discount > 0 ? (
                        <div>
                          <span className="text-2xl font-bold text-primary-600">
                            {(product.price * (1 - product.discount / 100)).toFixed(2)} ج.م
                          </span>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm text-gray-500 line-through">
                              {product.price.toFixed(2)} ج.م
                            </span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-2xl font-bold text-primary-600">
                          {product.price.toFixed(2)} ج.م
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-600">
                        المخزون: {product.sizes?.reduce((sum, s) => sum + s.stock, 0) || 0}
                      </span>
                      {product.rating > 0 && (
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-500">⭐</span>
                          <span className="text-sm">{product.rating.toFixed(1)}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                      >
                        <FiEdit className="inline ml-2" />
                        تعديل
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-right p-4">الصورة</th>
                      <th className="text-right p-4">الاسم</th>
                      <th className="text-right p-4">السعر</th>
                      <th className="text-right p-4">المخزون</th>
                      <th className="text-right p-4">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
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
                          {product.discount > 0 ? (
                            <div>
                              <p className="text-red-600 font-semibold">
                                {(product.price * (1 - product.discount / 100)).toFixed(2)} ج.م
                              </p>
                              <p className="text-sm text-gray-500 line-through">
                                {product.price.toFixed(2)} ج.م
                              </p>
                            </div>
                          ) : (
                            <p className="font-semibold">{product.price.toFixed(2)} ج.م</p>
                          )}
                        </td>
                        <td className="p-4">
                          {product.sizes?.reduce((sum, s) => sum + s.stock, 0) || 0}
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(product)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                            >
                              <FiEdit />
                            </button>
                            <button
                              onClick={() => handleDelete(product._id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded"
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {showModal && (
        <ProductModal
          product={editingProduct}
          onClose={() => {
            setShowModal(false)
            setEditingProduct(null)
          }}
          onSave={() => {
            fetchProducts()
            setShowModal(false)
            setEditingProduct(null)
          }}
        />
      )}
    </div>
  )
}

export default Products


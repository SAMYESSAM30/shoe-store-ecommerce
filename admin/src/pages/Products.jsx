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


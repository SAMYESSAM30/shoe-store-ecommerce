import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi'
import { toast } from 'react-hot-toast'

const Brands = () => {
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingBrand, setEditingBrand] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    nameAr: '',
    description: '',
    descriptionAr: '',
    order: 0,
    active: true
  })

  useEffect(() => {
    fetchBrands()
  }, [])

  const fetchBrands = async () => {
    try {
      const { data } = await axios.get('/api/brands')
      setBrands(data)
    } catch (error) {
      toast.error('فشل تحميل العلامات التجارية')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingBrand) {
        await axios.put(`/api/brands/${editingBrand._id}`, formData)
        toast.success('تم تحديث العلامة التجارية بنجاح')
      } else {
        await axios.post('/api/brands', formData)
        toast.success('تم إضافة العلامة التجارية بنجاح')
      }
      setShowModal(false)
      setEditingBrand(null)
      setFormData({
        name: '',
        nameAr: '',
        description: '',
        descriptionAr: '',
        order: 0,
        active: true
      })
      fetchBrands()
    } catch (error) {
      toast.error(error.response?.data?.message || 'فشل حفظ العلامة التجارية')
    }
  }

  const handleEdit = (brand) => {
    setEditingBrand(brand)
    setFormData({
      name: brand.name || '',
      nameAr: brand.nameAr || '',
      description: brand.description || '',
      descriptionAr: brand.descriptionAr || '',
      order: brand.order || 0,
      active: brand.active !== undefined ? brand.active : true
    })
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذه العلامة التجارية؟')) return
    try {
      await axios.delete(`/api/brands/${id}`)
      toast.success('تم حذف العلامة التجارية بنجاح')
      fetchBrands()
    } catch (error) {
      toast.error('فشل حذف العلامة التجارية')
    }
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">العلامات التجارية</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setEditingBrand(null)
            setFormData({
              name: '',
              nameAr: '',
              description: '',
              descriptionAr: '',
              order: 0,
              active: true
            })
            setShowModal(true)
          }}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg"
        >
          <FiPlus />
          إضافة علامة تجارية
        </motion.button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {brands.map((brand) => (
            <motion.div
              key={brand._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg shadow-md p-6 text-center"
            >
              {brand.logo && (
                <img
                  src={brand.logo}
                  alt={brand.nameAr}
                  className="w-24 h-24 object-contain mx-auto mb-4"
                />
              )}
              <h3 className="text-lg font-bold mb-2">{brand.nameAr}</h3>
              <p className="text-gray-600 text-sm mb-4">{brand.name}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(brand)}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  <FiEdit className="inline ml-2" />
                  تعديل
                </button>
                <button
                  onClick={() => handleDelete(brand._id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  <FiTrash2 />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-md w-full p-6"
          >
            <h2 className="text-2xl font-bold mb-4">
              {editingBrand ? 'تعديل علامة تجارية' : 'إضافة علامة تجارية جديدة'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">الاسم (إنجليزي)</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">الاسم (عربي)</label>
                <input
                  type="text"
                  required
                  value={formData.nameAr}
                  onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">الترتيب</label>
                <input
                  type="number"
                  value={formData.order}
                  onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  className="ml-2"
                />
                <label>نشط</label>
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700"
                >
                  حفظ
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingBrand(null)
                  }}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Brands


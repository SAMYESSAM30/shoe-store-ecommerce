import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { FiPlus, FiEdit, FiTrash2, FiTag, FiCalendar } from 'react-icons/fi'
import { toast } from 'react-hot-toast'

const Discounts = () => {
  const [discounts, setDiscounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingDiscount, setEditingDiscount] = useState(null)
  const [formData, setFormData] = useState({
    code: '',
    type: 'percentage', // percentage or fixed
    value: 0,
    minPurchase: 0,
    maxDiscount: null,
    startDate: '',
    endDate: '',
    usageLimit: null,
    active: true
  })

  useEffect(() => {
    fetchDiscounts()
  }, [])

  const fetchDiscounts = async () => {
    setLoading(true)
    try {
      const { data } = await axios.get('/api/discounts')
      setDiscounts(data.discounts || data || [])
    } catch (error) {
      // If endpoint doesn't exist, use empty array
      setDiscounts([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingDiscount) {
        await axios.put(`/api/discounts/${editingDiscount._id}`, formData)
        toast.success('تم تحديث الكوبون بنجاح')
      } else {
        await axios.post('/api/discounts', formData)
        toast.success('تم إنشاء الكوبون بنجاح')
      }
      setShowModal(false)
      setEditingDiscount(null)
      setFormData({
        code: '',
        type: 'percentage',
        value: 0,
        minPurchase: 0,
        maxDiscount: null,
        startDate: '',
        endDate: '',
        usageLimit: null,
        active: true
      })
      fetchDiscounts()
    } catch (error) {
      toast.error('فشل حفظ الكوبون')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الكوبون؟')) return
    try {
      await axios.delete(`/api/discounts/${id}`)
      toast.success('تم حذف الكوبون بنجاح')
      fetchDiscounts()
    } catch (error) {
      toast.error('فشل حذف الكوبون')
    }
  }

  const handleEdit = (discount) => {
    setEditingDiscount(discount)
    setFormData({
      code: discount.code,
      type: discount.type,
      value: discount.value,
      minPurchase: discount.minPurchase || 0,
      maxDiscount: discount.maxDiscount,
      startDate: discount.startDate?.split('T')[0] || '',
      endDate: discount.endDate?.split('T')[0] || '',
      usageLimit: discount.usageLimit,
      active: discount.active
    })
    setShowModal(true)
  }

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
        <h1 className="text-3xl font-bold">العروض والكوبونات</h1>
        <button
          onClick={() => {
            setEditingDiscount(null)
            setFormData({
              code: '',
              type: 'percentage',
              value: 0,
              minPurchase: 0,
              maxDiscount: null,
              startDate: '',
              endDate: '',
              usageLimit: null,
              active: true
            })
            setShowModal(true)
          }}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          <FiPlus />
          إضافة كوبون
        </button>
      </div>

      {/* Discounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {discounts.map((discount) => (
          <motion.div
            key={discount._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary-600"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <FiTag className="text-primary-600" />
                  <span className="text-2xl font-bold">{discount.code}</span>
                </div>
                <p className="text-gray-600">
                  {discount.type === 'percentage'
                    ? `${discount.value}% خصم`
                    : `${discount.value} ج.م خصم`}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  discount.active
                    ? 'bg-green-100 text-green-600'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {discount.active ? 'نشط' : 'غير نشط'}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              {discount.minPurchase > 0 && (
                <p className="text-sm text-gray-600">
                  الحد الأدنى للشراء: {discount.minPurchase} ج.م
                </p>
              )}
              {discount.usageLimit && (
                <p className="text-sm text-gray-600">
                  حد الاستخدام: {discount.usageLimit}
                </p>
              )}
              {discount.startDate && discount.endDate && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FiCalendar size={14} />
                  <span>
                    {new Date(discount.startDate).toLocaleDateString('ar-EG')} -{' '}
                    {new Date(discount.endDate).toLocaleDateString('ar-EG')}
                  </span>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(discount)}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center justify-center gap-2"
              >
                <FiEdit />
                تعديل
              </button>
              <button
                onClick={() => handleDelete(discount._id)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                <FiTrash2 />
              </button>
            </div>
          </motion.div>
        ))}

        {discounts.length === 0 && (
          <div className="col-span-full text-center py-12">
            <FiTag size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">لا توجد كوبونات</p>
            <button
              onClick={() => setShowModal(true)}
              className="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              إضافة كوبون جديد
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-6 w-full max-w-md"
          >
            <h2 className="text-2xl font-bold mb-4">
              {editingDiscount ? 'تعديل الكوبون' : 'إضافة كوبون جديد'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">كود الكوبون</label>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">نوع الخصم</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  <option value="percentage">نسبة مئوية (%)</option>
                  <option value="fixed">مبلغ ثابت (ج.م)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  قيمة الخصم {formData.type === 'percentage' ? '(%)' : '(ج.م)'}
                </label>
                <input
                  type="number"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg"
                  required
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">الحد الأدنى للشراء (ج.م)</label>
                <input
                  type="number"
                  value={formData.minPurchase}
                  onChange={(e) => setFormData({ ...formData, minPurchase: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg"
                  min="0"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">تاريخ البداية</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">تاريخ النهاية</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  className="rounded"
                />
                <label className="text-sm">نشط</label>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  حفظ
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingDiscount(null)
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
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

export default Discounts


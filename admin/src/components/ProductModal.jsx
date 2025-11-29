import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { FiX } from 'react-icons/fi'
import { toast } from 'react-hot-toast'

const ProductModal = ({ product, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    nameAr: '',
    description: '',
    descriptionAr: '',
    price: '',
    originalPrice: '',
    discount: 0,
    category: '',
    brand: '',
    gender: 'unisex',
    featured: false,
    newArrival: false,
    bestSeller: false,
    sizes: [{ size: '', stock: 0 }],
    colors: [''],
    images: []
  })
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchCategories()
    fetchBrands()
    if (product) {
      setFormData({
        name: product.name || '',
        nameAr: product.nameAr || '',
        description: product.description || '',
        descriptionAr: product.descriptionAr || '',
        price: product.price || '',
        originalPrice: product.originalPrice || '',
        discount: product.discount || 0,
        category: product.category?._id || product.category || '',
        brand: product.brand?._id || product.brand || '',
        gender: product.gender || 'unisex',
        featured: product.featured || false,
        newArrival: product.newArrival || false,
        bestSeller: product.bestSeller || false,
        sizes: product.sizes?.length > 0 ? product.sizes : [{ size: '', stock: 0 }],
        colors: product.colors?.length > 0 ? product.colors : [''],
        images: product.images || []
      })
    }
  }, [product])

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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSizeChange = (index, field, value) => {
    const newSizes = [...formData.sizes]
    newSizes[index][field] = value
    setFormData({ ...formData, sizes: newSizes })
  }

  const addSize = () => {
    setFormData({
      ...formData,
      sizes: [...formData.sizes, { size: '', stock: 0 }]
    })
  }

  const removeSize = (index) => {
    setFormData({
      ...formData,
      sizes: formData.sizes.filter((_, i) => i !== index)
    })
  }

  const handleColorChange = (index, value) => {
    const newColors = [...formData.colors]
    newColors[index] = value
    setFormData({ ...formData, colors: newColors })
  }

  const addColor = () => {
    setFormData({
      ...formData,
      colors: [...formData.colors, '']
    })
  }

  const removeColor = (index) => {
    setFormData({
      ...formData,
      colors: formData.colors.filter((_, i) => i !== index)
    })
  }

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files)
    setLoading(true)
    try {
      const formData = new FormData()
      files.forEach(file => formData.append('images', file))
      const { data } = await axios.post('/api/upload/images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...data.paths]
      }))
      toast.success('تم رفع الصور بنجاح')
    } catch (error) {
      toast.error('فشل رفع الصور')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const dataToSend = {
        ...formData,
        price: Number(formData.price),
        originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
        discount: Number(formData.discount),
        sizes: formData.sizes.filter(s => s.size && s.stock >= 0),
        colors: formData.colors.filter(c => c.trim() !== '')
      }

      if (product) {
        await axios.put(`/api/products/${product._id}`, dataToSend)
        toast.success('تم تحديث المنتج بنجاح')
      } else {
        await axios.post('/api/products', dataToSend)
        toast.success('تم إضافة المنتج بنجاح')
      }
      onSave()
    } catch (error) {
      toast.error(error.response?.data?.message || 'فشل حفظ المنتج')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            {product ? 'تعديل منتج' : 'إضافة منتج جديد'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">الاسم (إنجليزي)</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">الاسم (عربي)</label>
              <input
                type="text"
                name="nameAr"
                required
                value={formData.nameAr}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">الوصف (إنجليزي)</label>
              <textarea
                name="description"
                required
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">الوصف (عربي)</label>
              <textarea
                name="descriptionAr"
                required
                value={formData.descriptionAr}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">السعر</label>
              <input
                type="number"
                name="price"
                required
                min="0"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">السعر الأصلي</label>
              <input
                type="number"
                name="originalPrice"
                min="0"
                step="0.01"
                value={formData.originalPrice}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">الخصم (%)</label>
              <input
                type="number"
                name="discount"
                min="0"
                max="100"
                value={formData.discount}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">الفئة</label>
              <select
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="">اختر الفئة</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat._id}>{cat.nameAr}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">العلامة التجارية</label>
              <select
                name="brand"
                required
                value={formData.brand}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="">اختر العلامة</option>
                {brands.map(brand => (
                  <option key={brand._id} value={brand._id}>{brand.nameAr}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">النوع</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="unisex">للجنسين</option>
                <option value="men">رجالي</option>
                <option value="women">نسائي</option>
                <option value="kids">أطفال</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
                className="ml-2"
              />
              مميز
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="newArrival"
                checked={formData.newArrival}
                onChange={handleChange}
                className="ml-2"
              />
              وصول جديد
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="bestSeller"
                checked={formData.bestSeller}
                onChange={handleChange}
                className="ml-2"
              />
              الأكثر مبيعاً
            </label>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">المقاسات والمخزون</label>
            {formData.sizes.map((size, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="المقاس"
                  value={size.size}
                  onChange={(e) => handleSizeChange(index, 'size', e.target.value)}
                  className="flex-1 px-4 py-2 border rounded-lg"
                />
                <input
                  type="number"
                  placeholder="المخزون"
                  min="0"
                  value={size.stock}
                  onChange={(e) => handleSizeChange(index, 'stock', parseInt(e.target.value))}
                  className="w-32 px-4 py-2 border rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeSize(index)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg"
                >
                  حذف
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addSize}
              className="px-4 py-2 bg-gray-200 rounded-lg"
            >
              إضافة مقاس
            </button>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">الألوان</label>
            {formData.colors.map((color, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="اللون"
                  value={color}
                  onChange={(e) => handleColorChange(index, e.target.value)}
                  className="flex-1 px-4 py-2 border rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeColor(index)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg"
                >
                  حذف
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addColor}
              className="px-4 py-2 bg-gray-200 rounded-lg"
            >
              إضافة لون
            </button>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">الصور</label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full px-4 py-2 border rounded-lg"
            />
            {formData.images.length > 0 && (
              <div className="grid grid-cols-4 gap-2 mt-4">
                {formData.images.map((img, index) => (
                  <div key={index} className="relative">
                    <img src={img} alt={`Product ${index}`} className="w-full h-24 object-cover rounded" />
                    <button
                      type="button"
                      onClick={() => {
                        setFormData({
                          ...formData,
                          images: formData.images.filter((_, i) => i !== index)
                        })
                      }}
                      className="absolute top-1 left-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50"
            >
              {loading ? 'جاري الحفظ...' : 'حفظ'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
            >
              إلغاء
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

export default ProductModal


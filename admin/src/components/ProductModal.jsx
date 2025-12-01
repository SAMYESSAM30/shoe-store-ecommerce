import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Formik, Form, Field, ErrorMessage, FieldArray } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import { FiX } from 'react-icons/fi'
import { toast } from 'react-hot-toast'

const productSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, 'الاسم يجب أن يكون 3 أحرف على الأقل')
    .required('الاسم (إنجليزي) مطلوب'),
  nameAr: Yup.string()
    .min(3, 'الاسم يجب أن يكون 3 أحرف على الأقل')
    .required('الاسم (عربي) مطلوب'),
  description: Yup.string()
    .min(10, 'الوصف يجب أن يكون 10 أحرف على الأقل')
    .required('الوصف (إنجليزي) مطلوب'),
  descriptionAr: Yup.string()
    .min(10, 'الوصف يجب أن يكون 10 أحرف على الأقل')
    .required('الوصف (عربي) مطلوب'),
  price: Yup.number()
    .min(0, 'السعر يجب أن يكون أكبر من أو يساوي 0')
    .required('السعر مطلوب'),
  originalPrice: Yup.number()
    .min(0, 'السعر الأصلي يجب أن يكون أكبر من أو يساوي 0')
    .nullable(),
  discount: Yup.number()
    .min(0, 'الخصم يجب أن يكون أكبر من أو يساوي 0')
    .max(100, 'الخصم يجب أن يكون أقل من أو يساوي 100'),
  category: Yup.string()
    .required('الفئة مطلوبة'),
  brand: Yup.string()
    .required('العلامة التجارية مطلوبة'),
  gender: Yup.string()
    .oneOf(['unisex', 'men', 'women', 'kids'], 'النوع غير صحيح'),
  sizes: Yup.array()
    .of(
      Yup.object().shape({
        size: Yup.string().required('المقاس مطلوب'),
        stock: Yup.number().min(0, 'المخزون يجب أن يكون أكبر من أو يساوي 0').required('المخزون مطلوب')
      })
    )
    .min(1, 'يجب إضافة مقاس واحد على الأقل'),
  colors: Yup.array()
    .of(Yup.string().required('اللون مطلوب'))
    .min(1, 'يجب إضافة لون واحد على الأقل'),
  images: Yup.array()
    .min(1, 'يجب إضافة صورة واحدة على الأقل')
})

const ProductModal = ({ product, onClose, onSave }) => {
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    fetchCategories()
    fetchBrands()
  }, [])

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

  const handleImageUpload = async (e, setFieldValue, images) => {
    const files = Array.from(e.target.files)
    setUploading(true)
    try {
      const formData = new FormData()
      files.forEach(file => formData.append('images', file))
      const { data } = await axios.post('/api/upload/images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setFieldValue('images', [...images, ...data.paths])
      toast.success('تم رفع الصور بنجاح')
    } catch (error) {
      toast.error('فشل رفع الصور')
    } finally {
      setUploading(false)
    }
  }

  const initialValues = {
    name: product?.name || '',
    nameAr: product?.nameAr || '',
    description: product?.description || '',
    descriptionAr: product?.descriptionAr || '',
    price: product?.price || '',
    originalPrice: product?.originalPrice || '',
    discount: product?.discount || 0,
    category: product?.category?._id || product?.category || '',
    brand: product?.brand?._id || product?.brand || '',
    gender: product?.gender || 'unisex',
    featured: product?.featured || false,
    newArrival: product?.newArrival || false,
    bestSeller: product?.bestSeller || false,
    sizes: product?.sizes?.length > 0 ? product.sizes : [{ size: '', stock: 0 }],
    colors: product?.colors?.length > 0 ? product.colors : [''],
    images: product?.images || []
  }

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const dataToSend = {
        ...values,
        price: Number(values.price),
        originalPrice: values.originalPrice ? Number(values.originalPrice) : undefined,
        discount: Number(values.discount),
        sizes: values.sizes.filter(s => s.size && s.stock >= 0),
        colors: values.colors.filter(c => c.trim() !== '')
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
      setSubmitting(false)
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

        <Formik
          initialValues={initialValues}
          validationSchema={productSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">الاسم (إنجليزي)</label>
                  <Field
                    type="text"
                    name="name"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">الاسم (عربي)</label>
                  <Field
                    type="text"
                    name="nameAr"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <ErrorMessage name="nameAr" component="div" className="text-red-500 text-sm mt-1" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">الوصف (إنجليزي)</label>
                  <Field
                    as="textarea"
                    name="description"
                    rows="3"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <ErrorMessage name="description" component="div" className="text-red-500 text-sm mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">الوصف (عربي)</label>
                  <Field
                    as="textarea"
                    name="descriptionAr"
                    rows="3"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <ErrorMessage name="descriptionAr" component="div" className="text-red-500 text-sm mt-1" />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">السعر</label>
                  <Field
                    type="number"
                    name="price"
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <ErrorMessage name="price" component="div" className="text-red-500 text-sm mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">السعر الأصلي</label>
                  <Field
                    type="number"
                    name="originalPrice"
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <ErrorMessage name="originalPrice" component="div" className="text-red-500 text-sm mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">الخصم (%)</label>
                  <Field
                    type="number"
                    name="discount"
                    min="0"
                    max="100"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <ErrorMessage name="discount" component="div" className="text-red-500 text-sm mt-1" />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">الفئة</label>
                  <Field
                    as="select"
                    name="category"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">اختر الفئة</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id}>{cat.nameAr}</option>
                    ))}
                  </Field>
                  <ErrorMessage name="category" component="div" className="text-red-500 text-sm mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">العلامة التجارية</label>
                  <Field
                    as="select"
                    name="brand"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">اختر العلامة</option>
                    {brands.map(brand => (
                      <option key={brand._id} value={brand._id}>{brand.nameAr}</option>
                    ))}
                  </Field>
                  <ErrorMessage name="brand" component="div" className="text-red-500 text-sm mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">النوع</label>
                  <Field
                    as="select"
                    name="gender"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="unisex">للجنسين</option>
                    <option value="men">رجالي</option>
                    <option value="women">نسائي</option>
                    <option value="kids">أطفال</option>
                  </Field>
                  <ErrorMessage name="gender" component="div" className="text-red-500 text-sm mt-1" />
                </div>
              </div>

              <div className="flex gap-4">
                <label className="flex items-center">
                  <Field type="checkbox" name="featured" className="ml-2" />
                  مميز
                </label>
                <label className="flex items-center">
                  <Field type="checkbox" name="newArrival" className="ml-2" />
                  وصول جديد
                </label>
                <label className="flex items-center">
                  <Field type="checkbox" name="bestSeller" className="ml-2" />
                  الأكثر مبيعاً
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">المقاسات والمخزون</label>
                <FieldArray name="sizes">
                  {({ push, remove }) => (
                    <div>
                      {values.sizes.map((size, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <Field
                            type="text"
                            name={`sizes.${index}.size`}
                            placeholder="المقاس"
                            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          />
                          <Field
                            type="number"
                            name={`sizes.${index}.stock`}
                            placeholder="المخزون"
                            min="0"
                            className="w-32 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          />
                          <button
                            type="button"
                            onClick={() => remove(index)}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg"
                          >
                            حذف
                          </button>
                        </div>
                      ))}
                      <ErrorMessage name="sizes" component="div" className="text-red-500 text-sm mt-1" />
                      <button
                        type="button"
                        onClick={() => push({ size: '', stock: 0 })}
                        className="px-4 py-2 bg-gray-200 rounded-lg"
                      >
                        إضافة مقاس
                      </button>
                    </div>
                  )}
                </FieldArray>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">الألوان</label>
                <FieldArray name="colors">
                  {({ push, remove }) => (
                    <div>
                      {values.colors.map((color, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <Field
                            type="text"
                            name={`colors.${index}`}
                            placeholder="اللون"
                            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          />
                          <button
                            type="button"
                            onClick={() => remove(index)}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg"
                          >
                            حذف
                          </button>
                        </div>
                      ))}
                      <ErrorMessage name="colors" component="div" className="text-red-500 text-sm mt-1" />
                      <button
                        type="button"
                        onClick={() => push('')}
                        className="px-4 py-2 bg-gray-200 rounded-lg"
                      >
                        إضافة لون
                      </button>
                    </div>
                  )}
                </FieldArray>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">الصور</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, setFieldValue, values.images)}
                  className="w-full px-4 py-2 border rounded-lg"
                  disabled={uploading}
                />
                {uploading && <p className="text-sm text-gray-600 mt-2">جاري رفع الصور...</p>}
                {values.images.length > 0 && (
                  <div className="grid grid-cols-4 gap-2 mt-4">
                    {values.images.map((img, index) => (
                      <div key={index} className="relative">
                        <img src={img} alt={`Product ${index}`} className="w-full h-24 object-cover rounded" />
                        <button
                          type="button"
                          onClick={() => {
                            const newImages = values.images.filter((_, i) => i !== index)
                            setFieldValue('images', newImages)
                          }}
                          className="absolute top-1 left-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <ErrorMessage name="images" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting || uploading}
                  className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50"
                >
                  {isSubmitting ? 'جاري الحفظ...' : 'حفظ'}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
                >
                  إلغاء
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </motion.div>
    </div>
  )
}

export default ProductModal

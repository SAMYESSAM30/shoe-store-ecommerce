import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-hot-toast'

const checkoutSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(3, 'الاسم يجب أن يكون 3 أحرف على الأقل')
    .required('الاسم الكامل مطلوب'),
  phone: Yup.string()
    .matches(/^01[0-2,5]{1}[0-9]{8}$/, 'رقم الهاتف غير صحيح')
    .required('رقم الهاتف مطلوب'),
  address: Yup.string()
    .min(10, 'العنوان يجب أن يكون 10 أحرف على الأقل')
    .required('العنوان مطلوب'),
  city: Yup.string()
    .required('المدينة مطلوبة'),
  governorate: Yup.string()
    .required('المحافظة مطلوبة'),
  postalCode: Yup.string(),
  landmark: Yup.string(),
  paymentMethod: Yup.string()
    .oneOf(['cash', 'card', 'wallet'], 'طريقة الدفع غير صحيحة')
    .required('طريقة الدفع مطلوبة')
})

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const governorates = [
    'القاهرة', 'الجيزة', 'الإسكندرية', 'الدقهلية', 'البحيرة',
    'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'أسوان',
    'الشرقية', 'الغربية', 'كفر الشيخ', 'المنوفية', 'الفيوم',
    'بني سويف', 'الأقصر', 'البحر الأحمر', 'مطروح', 'شمال سيناء',
    'جنوب سيناء', 'السويس', 'الإسماعيلية', 'بورسعيد', 'دمياط'
  ]

  const handleSubmit = async (values) => {
    if (!user) {
      toast.error('يرجى تسجيل الدخول أولاً')
      navigate('/login')
      return
    }

    if (cartItems.length === 0) {
      toast.error('السلة فارغة')
      navigate('/cart')
      return
    }

    try {
      const orderItems = cartItems.map(item => ({
        product: item.product._id,
        name: item.product.nameAr,
        image: item.product.images[0],
        price: item.price,
        size: item.size,
        color: item.color,
        quantity: item.quantity
      }))

      const orderData = {
        orderItems,
        shippingAddress: {
          fullName: values.fullName,
          phone: values.phone,
          address: values.address,
          city: values.city,
          governorate: values.governorate,
          postalCode: values.postalCode,
          landmark: values.landmark
        },
        paymentMethod: values.paymentMethod,
        itemsPrice: getCartTotal(),
        shippingPrice: 50,
        taxPrice: getCartTotal() * 0.14,
        totalPrice: getCartTotal() + 50 + (getCartTotal() * 0.14)
      }

      const { data } = await axios.post('/api/orders', orderData)

      if (values.paymentMethod === 'card' || values.paymentMethod === 'wallet') {
        await axios.put(`/api/orders/${data._id}/pay`, {
          paymentResult: {
            id: 'mock_payment_id',
            status: 'completed',
            update_time: new Date().toISOString()
          }
        })
      }

      clearCart()
      toast.success('تم إنشاء الطلب بنجاح!')
      navigate(`/orders`)
    } catch (error) {
      console.error('Error creating order:', error)
      toast.error(error.response?.data?.message || 'فشل إنشاء الطلب')
    }
  }

  if (cartItems.length === 0) {
    navigate('/cart')
    return null
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">إتمام الشراء</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Formik
            initialValues={{
              fullName: user?.name || '',
              phone: user?.phone || '',
              address: '',
              city: '',
              governorate: '',
              postalCode: '',
              landmark: '',
              paymentMethod: 'cash'
            }}
            validationSchema={checkoutSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, values }) => (
              <Form className="space-y-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-bold mb-4">عنوان الشحن</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">الاسم الكامل *</label>
                      <Field
                        type="text"
                        name="fullName"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      <ErrorMessage name="fullName" component="div" className="text-red-500 text-sm mt-1" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">رقم الهاتف *</label>
                      <Field
                        type="tel"
                        name="phone"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      <ErrorMessage name="phone" component="div" className="text-red-500 text-sm mt-1" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold mb-2">العنوان *</label>
                      <Field
                        type="text"
                        name="address"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      <ErrorMessage name="address" component="div" className="text-red-500 text-sm mt-1" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">المدينة *</label>
                      <Field
                        type="text"
                        name="city"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      <ErrorMessage name="city" component="div" className="text-red-500 text-sm mt-1" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">المحافظة *</label>
                      <Field
                        as="select"
                        name="governorate"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">اختر المحافظة</option>
                        {governorates.map(gov => (
                          <option key={gov} value={gov}>{gov}</option>
                        ))}
                      </Field>
                      <ErrorMessage name="governorate" component="div" className="text-red-500 text-sm mt-1" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">الرمز البريدي</label>
                      <Field
                        type="text"
                        name="postalCode"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      <ErrorMessage name="postalCode" component="div" className="text-red-500 text-sm mt-1" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">معلم بارز</label>
                      <Field
                        type="text"
                        name="landmark"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      <ErrorMessage name="landmark" component="div" className="text-red-500 text-sm mt-1" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-bold mb-4">طريقة الدفع</h2>
                  <div className="space-y-3" role="group" aria-labelledby="payment-method-group">
                    <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
                      <Field
                        type="radio"
                        name="paymentMethod"
                        value="cash"
                        className="ml-2"
                      />
                      <span className="font-semibold">الدفع عند الاستلام</span>
                    </label>
                    <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
                      <Field
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        className="ml-2"
                      />
                      <span className="font-semibold">بطاقة ائتمانية</span>
                    </label>
                    <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
                      <Field
                        type="radio"
                        name="paymentMethod"
                        value="wallet"
                        className="ml-2"
                      />
                      <span className="font-semibold">محفظة إلكترونية</span>
                    </label>
                  </div>
                  <ErrorMessage name="paymentMethod" component="div" className="text-red-500 text-sm mt-2" />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50"
                >
                  {isSubmitting ? 'جاري المعالجة...' : 'تأكيد الطلب'}
                </motion.button>
              </Form>
            )}
          </Formik>
        </div>

        <div className="md:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-lg shadow-md p-6 sticky top-24"
          >
            <h2 className="text-xl font-bold mb-4">ملخص الطلب</h2>
            <div className="space-y-3 mb-4">
              {cartItems.map(item => (
                <div key={`${item.product._id}-${item.size}`} className="flex gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.nameAr}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{item.product.nameAr}</p>
                    <p className="text-xs text-gray-600">المقاس: {item.size}</p>
                    <p className="text-xs text-gray-600">الكمية: {item.quantity}</p>
                  </div>
                  <p className="font-semibold">{(item.price * item.quantity).toFixed(2)} ج.م</p>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>المجموع الفرعي:</span>
                <span>{getCartTotal().toFixed(2)} ج.م</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>الشحن:</span>
                <span>50.00 ج.م</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>الضريبة (14%):</span>
                <span>{(getCartTotal() * 0.14).toFixed(2)} ج.م</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-lg font-bold">
                <span>الإجمالي:</span>
                <span className="text-primary-600">
                  {(getCartTotal() + 50 + (getCartTotal() * 0.14)).toFixed(2)} ج.م
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Checkout

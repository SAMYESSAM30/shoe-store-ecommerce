import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-hot-toast'

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    governorate: '',
    postalCode: '',
    landmark: ''
  })
  const [paymentMethod, setPaymentMethod] = useState('cash')

  const governorates = [
    'القاهرة', 'الجيزة', 'الإسكندرية', 'الدقهلية', 'البحيرة',
    'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'أسوان',
    'الشرقية', 'الغربية', 'كفر الشيخ', 'المنوفية', 'الفيوم',
    'بني سويف', 'الأقصر', 'البحر الأحمر', 'مطروح', 'شمال سيناء',
    'جنوب سيناء', 'السويس', 'الإسماعيلية', 'بورسعيد', 'دمياط'
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    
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

    setLoading(true)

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
        shippingAddress,
        paymentMethod,
        itemsPrice: getCartTotal(),
        shippingPrice: 50,
        taxPrice: getCartTotal() * 0.14, // 14% tax
        totalPrice: getCartTotal() + 50 + (getCartTotal() * 0.14)
      }

      const { data } = await axios.post('/api/orders', orderData)

      if (paymentMethod === 'card' || paymentMethod === 'wallet') {
        // In a real app, you would integrate with payment gateway here
        // For now, we'll just mark as paid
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
    } finally {
      setLoading(false)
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
        {/* Checkout Form */}
        <div className="md:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Shipping Address */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">عنوان الشحن</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">الاسم الكامل *</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.fullName}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">رقم الهاتف *</label>
                  <input
                    type="tel"
                    required
                    value={shippingAddress.phone}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">العنوان *</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.address}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, address: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">المدينة *</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">المحافظة *</label>
                  <select
                    required
                    value={shippingAddress.governorate}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, governorate: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  >
                    <option value="">اختر المحافظة</option>
                    {governorates.map(gov => (
                      <option key={gov} value={gov}>{gov}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">الرمز البريدي</label>
                  <input
                    type="text"
                    value={shippingAddress.postalCode}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">معلم بارز</label>
                  <input
                    type="text"
                    value={shippingAddress.landmark}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, landmark: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">طريقة الدفع</h2>
              <div className="space-y-3">
                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="ml-2"
                  />
                  <span className="font-semibold">الدفع عند الاستلام</span>
                </label>
                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="ml-2"
                  />
                  <span className="font-semibold">بطاقة ائتمانية</span>
                </label>
                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="wallet"
                    checked={paymentMethod === 'wallet'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="ml-2"
                  />
                  <span className="font-semibold">محفظة إلكترونية</span>
                </label>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50"
            >
              {loading ? 'جاري المعالجة...' : 'تأكيد الطلب'}
            </motion.button>
          </form>
        </div>

        {/* Order Summary */}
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


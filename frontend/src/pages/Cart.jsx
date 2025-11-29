import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { toast } from 'react-hot-toast'

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('السلة فارغة')
      return
    }
    navigate('/checkout')
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <FiShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold mb-4">السلة فارغة</h2>
          <p className="text-gray-600 mb-8">ابدأ التسوق لإضافة منتجات إلى السلة</p>
          <Link
            to="/products"
            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700"
          >
            تصفح المنتجات
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">سلة التسوق</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="md:col-span-2 space-y-4">
          {cartItems.map((item, index) => (
            <motion.div
              key={`${item.product._id}-${item.size}-${item.color}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-6 flex gap-4"
            >
              <img
                src={item.product.images[0]}
                alt={item.product.nameAr}
                className="w-24 h-24 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">{item.product.nameAr}</h3>
                <p className="text-sm text-gray-600 mb-2">{item.product.brand?.nameAr}</p>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <span>المقاس: {item.size}</span>
                  {item.color && <span>اللون: {item.color}</span>}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.product._id, item.size, item.color, item.quantity - 1)}
                      className="p-1 border rounded hover:bg-gray-100"
                    >
                      <FiMinus size={16} />
                    </button>
                    <span className="w-12 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product._id, item.size, item.color, item.quantity + 1)}
                      className="p-1 border rounded hover:bg-gray-100"
                    >
                      <FiPlus size={16} />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg text-primary-600">
                      {(item.price * item.quantity).toFixed(2)} ج.م
                    </p>
                    {item.quantity > 1 && (
                      <p className="text-sm text-gray-500">
                        {item.price.toFixed(2)} ج.م للقطعة
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  removeFromCart(item.product._id, item.size, item.color)
                  toast.success('تم حذف المنتج من السلة')
                }}
                className="text-red-500 hover:text-red-700 p-2"
              >
                <FiTrash2 size={20} />
              </button>
            </motion.div>
          ))}
          
          <button
            onClick={() => {
              clearCart()
              toast.success('تم مسح السلة')
            }}
            className="text-red-600 hover:text-red-700 font-semibold"
          >
            مسح السلة بالكامل
          </button>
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
              <div className="flex justify-between text-gray-600">
                <span>عدد المنتجات:</span>
                <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>المجموع الفرعي:</span>
                <span>{getCartTotal().toFixed(2)} ج.م</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>الشحن:</span>
                <span>50.00 ج.م</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-lg font-bold">
                <span>الإجمالي:</span>
                <span className="text-primary-600">{(getCartTotal() + 50).toFixed(2)} ج.م</span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCheckout}
              className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700"
            >
              إتمام الشراء
            </motion.button>
            <Link
              to="/products"
              className="block text-center mt-4 text-primary-600 hover:text-primary-700"
            >
              متابعة التسوق
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Cart


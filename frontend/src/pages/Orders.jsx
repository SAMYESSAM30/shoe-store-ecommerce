import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { FiPackage, FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi'

const Orders = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    fetchOrders()
  }, [user, navigate])

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('/api/orders/myorders')
      setOrders(data)
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <FiCheckCircle className="text-green-500" />
      case 'cancelled':
        return <FiXCircle className="text-red-500" />
      case 'pending':
        return <FiClock className="text-yellow-500" />
      default:
        return <FiPackage className="text-blue-500" />
    }
  }

  const getStatusText = (status) => {
    const statusMap = {
      pending: 'قيد الانتظار',
      processing: 'قيد المعالجة',
      shipped: 'تم الشحن',
      delivered: 'تم التسليم',
      cancelled: 'ملغي'
    }
    return statusMap[status] || status
  }

  if (!user) {
    return null
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">طلباتي</h1>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <FiPackage size={64} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 text-lg">لا توجد طلبات</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <motion.div
              key={order._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg shadow-md p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-gray-600">رقم الطلب: {order._id.slice(-8)}</p>
                  <p className="text-sm text-gray-600">
                    التاريخ: {new Date(order.createdAt).toLocaleDateString('ar-EG')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusIcon(order.status)}
                  <span className="font-semibold">{getStatusText(order.status)}</span>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                {order.orderItems.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-600">المقاس: {item.size}</p>
                      <p className="text-sm text-gray-600">الكمية: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">{item.price.toFixed(2)} ج.م</p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600">الشحن إلى:</p>
                  <p className="font-semibold">
                    {order.shippingAddress.city}, {order.shippingAddress.governorate}
                  </p>
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-600">الإجمالي:</p>
                  <p className="text-xl font-bold text-primary-600">
                    {order.totalPrice.toFixed(2)} ج.م
                  </p>
                </div>
              </div>

              {order.trackingNumber && (
                <div className="mt-4 p-3 bg-gray-50 rounded">
                  <p className="text-sm">
                    <span className="font-semibold">رقم التتبع:</span> {order.trackingNumber}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Orders


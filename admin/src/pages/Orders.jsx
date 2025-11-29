import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { FiPackage, FiCheckCircle, FiXCircle, FiClock, FiTruck } from 'react-icons/fi'
import { toast } from 'react-hot-toast'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')

  useEffect(() => {
    fetchOrders()
  }, [statusFilter])

  const fetchOrders = async () => {
    try {
      const params = statusFilter ? `?status=${statusFilter}` : ''
      const { data } = await axios.get(`/api/orders${params}`)
      setOrders(data.orders || data)
    } catch (error) {
      toast.error('فشل تحميل الطلبات')
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId, status, trackingNumber = '') => {
    try {
      await axios.put(`/api/orders/${orderId}/status`, { status, trackingNumber })
      toast.success('تم تحديث حالة الطلب بنجاح')
      fetchOrders()
    } catch (error) {
      toast.error('فشل تحديث حالة الطلب')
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
      case 'shipped':
        return <FiTruck className="text-blue-500" />
      default:
        return <FiPackage className="text-gray-500" />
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

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">الطلبات</h1>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="">جميع الحالات</option>
          <option value="pending">قيد الانتظار</option>
          <option value="processing">قيد المعالجة</option>
          <option value="shipped">تم الشحن</option>
          <option value="delivered">تم التسليم</option>
          <option value="cancelled">ملغي</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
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
                  <p className="text-sm text-gray-600">العميل: {order.user?.name}</p>
                  <p className="text-sm text-gray-600">البريد: {order.user?.email}</p>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusIcon(order.status)}
                  <span className="font-semibold">{getStatusText(order.status)}</span>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                {order.orderItems?.map((item, index) => (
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
                    {order.shippingAddress?.city}, {order.shippingAddress?.governorate}
                  </p>
                  <p className="text-sm text-gray-600">{order.shippingAddress?.address}</p>
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-600">الإجمالي:</p>
                  <p className="text-xl font-bold text-primary-600">
                    {order.totalPrice?.toFixed(2)} ج.م
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                {order.status === 'pending' && (
                  <>
                    <button
                      onClick={() => updateOrderStatus(order._id, 'processing')}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                      بدء المعالجة
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order._id, 'cancelled')}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      إلغاء
                    </button>
                  </>
                )}
                {order.status === 'processing' && (
                  <button
                    onClick={() => {
                      const tracking = prompt('أدخل رقم التتبع:')
                      if (tracking) {
                        updateOrderStatus(order._id, 'shipped', tracking)
                      }
                    }}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  >
                    تم الشحن
                  </button>
                )}
                {order.status === 'shipped' && (
                  <button
                    onClick={() => updateOrderStatus(order._id, 'delivered')}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                  >
                    تم التسليم
                  </button>
                )}
                {order.trackingNumber && (
                  <div className="px-4 py-2 bg-gray-100 rounded-lg">
                    <span className="text-sm font-semibold">رقم التتبع: </span>
                    <span>{order.trackingNumber}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Orders


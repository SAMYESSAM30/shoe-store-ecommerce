import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiCreditCard, FiDollarSign, FiCheckCircle, FiXCircle } from 'react-icons/fi'

const Payments = () => {
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      name: 'الدفع الإلكتروني (Stripe)',
      type: 'stripe',
      enabled: true,
      description: 'الدفع بالبطاقات الائتمانية',
      icon: FiCreditCard
    },
    {
      id: 2,
      name: 'الدفع عند الاستلام',
      type: 'cod',
      enabled: true,
      description: 'ادفع نقداً عند استلام الطلب',
      icon: FiDollarSign
    },
    {
      id: 3,
      name: 'التحويل البنكي',
      type: 'bank',
      enabled: false,
      description: 'تحويل مباشر إلى الحساب البنكي',
      icon: FiCreditCard
    }
  ])

  const togglePaymentMethod = (id) => {
    setPaymentMethods(prev =>
      prev.map(method =>
        method.id === id ? { ...method, enabled: !method.enabled } : method
      )
    )
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">المدفوعات</h1>

      {/* Payment Methods */}
      <div className="space-y-4">
        {paymentMethods.map((method) => {
          const Icon = method.icon
          return (
            <motion.div
              key={method.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg shadow-md p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary-100 rounded-lg">
                    <Icon size={24} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{method.name}</h3>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      method.enabled
                        ? 'bg-green-100 text-green-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {method.enabled ? 'نشط' : 'غير نشط'}
                  </span>
                  <button
                    onClick={() => togglePaymentMethod(method.id)}
                    className={`p-2 rounded-lg transition ${
                      method.enabled
                        ? 'bg-green-100 text-green-600 hover:bg-green-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {method.enabled ? <FiCheckCircle size={20} /> : <FiXCircle size={20} />}
                  </button>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Payment Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-8 bg-white rounded-lg shadow-md p-6"
      >
        <h2 className="text-xl font-bold mb-4">إعدادات الدفع</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Stripe Secret Key</label>
            <input
              type="password"
              placeholder="sk_test_..."
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Stripe Publishable Key</label>
            <input
              type="text"
              placeholder="pk_test_..."
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>
          <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            حفظ الإعدادات
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default Payments


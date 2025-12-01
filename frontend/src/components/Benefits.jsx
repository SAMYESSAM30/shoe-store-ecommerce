import { motion } from 'framer-motion'
import { FiTruck, FiRefreshCw, FiDollarSign, FiShield } from 'react-icons/fi'

const benefits = [
  {
    icon: FiTruck,
    title: 'توصيل سريع',
    description: 'شحن مجاني لجميع الطلبات - توصيل خلال 24-48 ساعة',
    color: 'bg-blue-500'
  },
  {
    icon: FiRefreshCw,
    title: 'إرجاع مجاني',
    description: 'إرجاع مجاني خلال 14 يوم من الاستلام',
    color: 'bg-green-500'
  },
  {
    icon: FiDollarSign,
    title: 'الدفع عند الاستلام',
    description: 'ادفع نقداً عند استلام طلبك',
    color: 'bg-purple-500'
  },
  {
    icon: FiShield,
    title: 'ضمان الجودة',
    description: 'منتجات أصلية 100% مع ضمان الجودة',
    color: 'bg-orange-500'
  }
]

const Benefits = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">مميزاتنا</h2>
          <p className="text-gray-600 text-lg">لماذا يجب أن تشتري منا؟ لماذا يجب أن تثق بنا؟</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className={`${benefit.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Benefits


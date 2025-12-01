import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiTruck, FiMapPin, FiDollarSign, FiEdit, FiPlus } from 'react-icons/fi'
import { toast } from 'react-hot-toast'

const Shipping = () => {
  const [zones, setZones] = useState([
    {
      id: 1,
      name: 'القاهرة الكبرى',
      governorates: ['القاهرة', 'الجيزة', 'القليوبية'],
      cost: 30,
      freeShippingThreshold: 500
    },
    {
      id: 2,
      name: 'المحافظات',
      governorates: ['الإسكندرية', 'المنصورة', 'طنطا'],
      cost: 50,
      freeShippingThreshold: 1000
    },
    {
      id: 3,
      name: 'الصعيد',
      governorates: ['أسيوط', 'سوهاج', 'قنا'],
      cost: 80,
      freeShippingThreshold: 1500
    }
  ])

  const [showModal, setShowModal] = useState(false)
  const [editingZone, setEditingZone] = useState(null)

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">الشحن والتوصيل</h1>
        <button
          onClick={() => {
            setEditingZone(null)
            setShowModal(true)
          }}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          <FiPlus />
          إضافة منطقة
        </button>
      </div>

      {/* Shipping Zones */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {zones.map((zone) => (
          <motion.div
            key={zone.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary-600"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold mb-2">{zone.name}</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <FiMapPin size={16} />
                    <span className="text-sm">{zone.governorates.join('، ')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <FiDollarSign size={16} />
                    <span className="text-sm">تكلفة الشحن: {zone.cost} ج.م</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <FiTruck size={16} />
                    <span className="text-sm">
                      شحن مجاني عند الشراء بـ {zone.freeShippingThreshold} ج.م أو أكثر
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                setEditingZone(zone)
                setShowModal(true)
              }}
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center justify-center gap-2"
            >
              <FiEdit />
              تعديل
            </button>
          </motion.div>
        ))}
      </div>

      {/* Shipping Methods */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 bg-white rounded-lg shadow-md p-6"
      >
        <h2 className="text-xl font-bold mb-4">طرق الشحن</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <FiTruck size={24} className="text-primary-600" />
              <div>
                <p className="font-semibold">شحن عادي</p>
                <p className="text-sm text-gray-600">3-5 أيام عمل</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
              نشط
            </span>
          </div>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <FiTruck size={24} className="text-primary-600" />
              <div>
                <p className="font-semibold">شحن سريع</p>
                <p className="text-sm text-gray-600">1-2 أيام عمل</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm">
              نشط
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Shipping


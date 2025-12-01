import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import {
  FiDownload,
  FiCalendar,
  FiDollarSign,
  FiShoppingCart,
  FiTrendingUp,
  FiTrendingDown
} from 'react-icons/fi'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { toast } from 'react-hot-toast'

const Reports = () => {
  const [loading, setLoading] = useState(true)
  const [dateRange, setDateRange] = useState('30days')
  const [reportData, setReportData] = useState(null)

  useEffect(() => {
    fetchReportData()
  }, [dateRange])

  const fetchReportData = async () => {
    setLoading(true)
    try {
      const { data } = await axios.get(`/api/analytics/reports?range=${dateRange}`)
      setReportData(data)
    } catch (error) {
      toast.error('فشل تحميل التقارير')
    } finally {
      setLoading(false)
    }
  }

  const exportReport = () => {
    toast.success('جاري تصدير التقرير...')
    // Implement export functionality
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">التقارير</h1>
        <div className="flex gap-4">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="7days">آخر 7 أيام</option>
            <option value="30days">آخر 30 يوم</option>
            <option value="90days">آخر 90 يوم</option>
            <option value="year">آخر سنة</option>
          </select>
          <button
            onClick={exportReport}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            <FiDownload />
            تصدير
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">إجمالي المبيعات</p>
              <p className="text-2xl font-bold">{reportData?.totalSales?.toFixed(2) || 0} ج.م</p>
              <div className="flex items-center gap-1 mt-2 text-green-600">
                <FiTrendingUp size={16} />
                <span className="text-sm">+12%</span>
              </div>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <FiDollarSign size={24} className="text-green-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">عدد الطلبات</p>
              <p className="text-2xl font-bold">{reportData?.totalOrders || 0}</p>
              <div className="flex items-center gap-1 mt-2 text-green-600">
                <FiTrendingUp size={16} />
                <span className="text-sm">+8%</span>
              </div>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <FiShoppingCart size={24} className="text-blue-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">متوسط قيمة الطلب</p>
              <p className="text-2xl font-bold">
                {reportData?.averageOrderValue?.toFixed(2) || 0} ج.م
              </p>
              <div className="flex items-center gap-1 mt-2 text-red-600">
                <FiTrendingDown size={16} />
                <span className="text-sm">-3%</span>
              </div>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <FiDollarSign size={24} className="text-purple-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">العملاء الجدد</p>
              <p className="text-2xl font-bold">{reportData?.newCustomers || 0}</p>
              <div className="flex items-center gap-1 mt-2 text-green-600">
                <FiTrendingUp size={16} />
                <span className="text-sm">+15%</span>
              </div>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <FiShoppingCart size={24} className="text-orange-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">المبيعات اليومية</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={reportData?.dailySales || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="sales" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">الطلبات حسب الحالة</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reportData?.ordersByStatus || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="status" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Top Products Table */}
      {reportData?.topProducts && reportData.topProducts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">أفضل المنتجات مبيعاً</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-3">المنتج</th>
                  <th className="text-right p-3">الكمية المباعة</th>
                  <th className="text-right p-3">إجمالي المبيعات</th>
                  <th className="text-right p-3">النسبة</th>
                </tr>
              </thead>
              <tbody>
                {reportData.topProducts.map((product, index) => (
                  <tr key={product._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <span>{product.name}</span>
                      </div>
                    </td>
                    <td className="p-3">{product.quantity}</td>
                    <td className="p-3">{product.total.toFixed(2)} ج.م</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${product.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">{product.percentage}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default Reports


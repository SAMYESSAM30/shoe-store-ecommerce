import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import {
  FiTrendingUp,
  FiTrendingDown,
  FiUsers,
  FiShoppingCart,
  FiDollarSign,
  FiPackage
} from 'react-icons/fi'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

const Analytics = () => {
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('30days')
  const [analytics, setAnalytics] = useState(null)

  useEffect(() => {
    fetchAnalytics()
  }, [timeRange])

  const fetchAnalytics = async () => {
    setLoading(true)
    try {
      const { data } = await axios.get(`/api/analytics?range=${timeRange}`)
      setAnalytics(data)
    } catch (error) {
      console.error('Error fetching analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8']

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">التحليلات</h1>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="7days">آخر 7 أيام</option>
          <option value="30days">آخر 30 يوم</option>
          <option value="90days">آخر 90 يوم</option>
          <option value="year">آخر سنة</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">معدل التحويل</p>
              <p className="text-2xl font-bold">3.2%</p>
              <div className="flex items-center gap-1 mt-2 text-green-600">
                <FiTrendingUp size={16} />
                <span className="text-sm">+0.5%</span>
              </div>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <FiTrendingUp size={24} className="text-blue-600" />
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
              <p className="text-gray-600 text-sm mb-1">متوسط قيمة السلة</p>
              <p className="text-2xl font-bold">
                {analytics?.averageCartValue?.toFixed(2) || 0} ج.م
              </p>
              <div className="flex items-center gap-1 mt-2 text-green-600">
                <FiTrendingUp size={16} />
                <span className="text-sm">+5%</span>
              </div>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <FiShoppingCart size={24} className="text-green-600" />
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
              <p className="text-gray-600 text-sm mb-1">العملاء المتكررين</p>
              <p className="text-2xl font-bold">{analytics?.repeatCustomers || 0}%</p>
              <div className="flex items-center gap-1 mt-2 text-green-600">
                <FiTrendingUp size={16} />
                <span className="text-sm">+2%</span>
              </div>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <FiUsers size={24} className="text-purple-600" />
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
              <p className="text-gray-600 text-sm mb-1">معدل الإرجاع</p>
              <p className="text-2xl font-bold">2.1%</p>
              <div className="flex items-center gap-1 mt-2 text-red-600">
                <FiTrendingDown size={16} />
                <span className="text-sm">-0.3%</span>
              </div>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <FiPackage size={24} className="text-orange-600" />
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
          <h2 className="text-xl font-bold mb-4">الاتجاهات الزمنية</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics?.trends || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#8884d8" name="المبيعات" />
              <Line type="monotone" dataKey="orders" stroke="#82ca9d" name="الطلبات" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">توزيع المبيعات</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analytics?.salesDistribution || []}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {(analytics?.salesDistribution || []).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Additional Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-md p-6"
      >
        <h2 className="text-xl font-bold mb-4">تحليلات إضافية</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">أوقات الذروة</p>
            <p className="text-lg font-bold">6 PM - 9 PM</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">أكثر أيام الأسبوع مبيعاً</p>
            <p className="text-lg font-bold">الجمعة والسبت</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">معدل الإتمام</p>
            <p className="text-lg font-bold">87.5%</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Analytics


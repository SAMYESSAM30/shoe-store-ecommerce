import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import {
  FiDollarSign,
  FiShoppingCart,
  FiUsers,
  FiPackage,
  FiTrendingUp,
  FiTrendingDown
} from 'react-icons/fi'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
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

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const { data } = await axios.get('/api/analytics/dashboard')
      setStats(data)
    } catch (error) {
      console.error('Error fetching stats:', error)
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

  const statCards = [
    {
      title: 'إجمالي المبيعات',
      value: `${stats?.totalSales?.toFixed(2) || 0} ج.م`,
      icon: FiDollarSign,
      color: 'bg-green-500',
      trend: '+12%'
    },
    {
      title: 'الطلبات',
      value: stats?.totalOrders || 0,
      icon: FiShoppingCart,
      color: 'bg-blue-500',
      trend: '+8%'
    },
    {
      title: 'المستخدمين',
      value: stats?.totalUsers || 0,
      icon: FiUsers,
      color: 'bg-purple-500',
      trend: '+15%'
    },
    {
      title: 'المنتجات',
      value: stats?.totalProducts || 0,
      icon: FiPackage,
      color: 'bg-orange-500',
      trend: '+5%'
    }
  ]

  const orderStatusData = stats?.ordersByStatus?.map(item => ({
    name: item._id === 'pending' ? 'قيد الانتظار' :
          item._id === 'processing' ? 'قيد المعالجة' :
          item._id === 'shipped' ? 'تم الشحن' :
          item._id === 'delivered' ? 'تم التسليم' : 'ملغي',
    value: item.count
  })) || []

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8']

  const salesByMonthData = stats?.salesByMonth?.map(item => ({
    name: `${item._id.month}/${item._id.year}`,
    sales: item.total,
    orders: item.count
  })) || []

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">لوحة التحكم</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2 text-green-600">
                    <FiTrendingUp size={16} />
                    <span className="text-sm">{stat.trend}</span>
                  </div>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Sales by Month */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">المبيعات الشهرية</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesByMonthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#8884d8" name="المبيعات (ج.م)" />
              <Line type="monotone" dataKey="orders" stroke="#82ca9d" name="عدد الطلبات" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Orders by Status */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">الطلبات حسب الحالة</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={orderStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {orderStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Top Products */}
      {stats?.topProducts && stats.topProducts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6 mb-8"
        >
          <h2 className="text-xl font-bold mb-4">أفضل المنتجات مبيعاً</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-3">المنتج</th>
                  <th className="text-right p-3">المباع</th>
                  <th className="text-right p-3">السعر</th>
                </tr>
              </thead>
              <tbody>
                {stats.topProducts.map((product) => (
                  <tr key={product._id} className="border-b">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images[0]}
                          alt={product.nameAr}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <span>{product.nameAr}</span>
                      </div>
                    </td>
                    <td className="p-3">{product.sold}</td>
                    <td className="p-3">{product.price.toFixed(2)} ج.م</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Top Categories & Brands */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {stats?.topCategories && stats.topCategories.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-md p-6"
          >
            <h2 className="text-xl font-bold mb-4">أفضل الفئات</h2>
            <div className="space-y-3">
              {stats.topCategories.map((category, index) => (
                <div key={category._id} className="flex justify-between items-center">
                  <span>{category.nameAr}</span>
                  <span className="font-semibold">{category.total.toFixed(2)} ج.م</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {stats?.topBrands && stats.topBrands.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-md p-6"
          >
            <h2 className="text-xl font-bold mb-4">أفضل العلامات التجارية</h2>
            <div className="space-y-3">
              {stats.topBrands.map((brand, index) => (
                <div key={brand._id} className="flex justify-between items-center">
                  <span>{brand.nameAr}</span>
                  <span className="font-semibold">{brand.total.toFixed(2)} ج.م</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Dashboard


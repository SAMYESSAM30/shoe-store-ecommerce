import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiLayout,
  FiPackage,
  FiTag,
  FiAward,
  FiShoppingCart,
  FiUsers,
  FiLogOut,
  FiMenu,
  FiX,
  FiBarChart2,
  FiSettings,
  FiDollarSign,
  FiTruck,
  FiBox,
  FiTrendingUp,
  FiFileText,
  FiCreditCard,
  FiMessageCircle
} from 'react-icons/fi'
import { useAuth } from '../hooks/useAuth'
import { useState } from 'react'

const Sidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, user } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [expandedSections, setExpandedSections] = useState({})

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const menuItems = [
    { path: '/', icon: FiLayout, label: 'لوحة التحكم', section: 'main' },
    { path: '/products', icon: FiPackage, label: 'المنتجات', section: 'main' },
    { path: '/orders', icon: FiShoppingCart, label: 'الطلبات', section: 'main' },
    { path: '/users', icon: FiUsers, label: 'العملاء', section: 'main' },
    { path: '/chat', icon: FiMessageCircle, label: 'الدردشة', section: 'main' },
  ]

  const catalogItems = [
    { path: '/categories', icon: FiTag, label: 'الفئات' },
    { path: '/brands', icon: FiAward, label: 'العلامات التجارية' },
    { path: '/inventory', icon: FiBox, label: 'المخزون' },
  ]

  const salesItems = [
    { path: '/discounts', icon: FiDollarSign, label: 'العروض والكوبونات' },
    { path: '/shipping', icon: FiTruck, label: 'الشحن والتوصيل' },
    { path: '/payments', icon: FiCreditCard, label: 'المدفوعات' },
  ]

  const analyticsItems = [
    { path: '/reports', icon: FiBarChart2, label: 'التقارير' },
    { path: '/analytics', icon: FiTrendingUp, label: 'التحليلات' },
  ]

  const settingsItems = [
    { path: '/settings', icon: FiSettings, label: 'الإعدادات' },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="fixed top-4 right-4 z-50 md:hidden bg-white p-2 rounded-lg shadow-lg"
      >
        {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className={`fixed md:static h-screen w-64 bg-gray-900 text-white z-40 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } transition-transform`}
      >
        <div className="p-4 h-full flex flex-col">
          <div className="mb-6">
            <h1 className="text-xl font-bold mb-2">👟 متجر الأحذية</h1>
            <p className="text-xs text-gray-400">لوحة التحكم</p>
          </div>
          
          <nav className="flex-1 overflow-y-auto space-y-1">
            {/* Main Menu */}
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition text-sm ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              )
            })}

            {/* Catalog Section */}
            <div className="mt-4 pt-4 border-t border-gray-800">
              <button
                onClick={() => toggleSection('catalog')}
                className="w-full flex items-center justify-between px-3 py-2 text-gray-400 text-xs font-semibold uppercase hover:text-gray-300"
              >
                <span>الفهرس</span>
                <span>{expandedSections.catalog ? '−' : '+'}</span>
              </button>
              {expandedSections.catalog && (
                <div className="mt-1 space-y-1">
                  {catalogItems.map((item) => {
                    const Icon = item.icon
                    const isActive = location.pathname === item.path
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2 mr-4 rounded-lg transition text-sm ${
                          isActive
                            ? 'bg-primary-600 text-white'
                            : 'text-gray-300 hover:bg-gray-800'
                        }`}
                      >
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Sales Section */}
            <div className="mt-2">
              <button
                onClick={() => toggleSection('sales')}
                className="w-full flex items-center justify-between px-3 py-2 text-gray-400 text-xs font-semibold uppercase hover:text-gray-300"
              >
                <span>المبيعات</span>
                <span>{expandedSections.sales ? '−' : '+'}</span>
              </button>
              {expandedSections.sales && (
                <div className="mt-1 space-y-1">
                  {salesItems.map((item) => {
                    const Icon = item.icon
                    const isActive = location.pathname === item.path
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2 mr-4 rounded-lg transition text-sm ${
                          isActive
                            ? 'bg-primary-600 text-white'
                            : 'text-gray-300 hover:bg-gray-800'
                        }`}
                      >
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Analytics Section */}
            <div className="mt-2">
              <button
                onClick={() => toggleSection('analytics')}
                className="w-full flex items-center justify-between px-3 py-2 text-gray-400 text-xs font-semibold uppercase hover:text-gray-300"
              >
                <span>التحليلات</span>
                <span>{expandedSections.analytics ? '−' : '+'}</span>
              </button>
              {expandedSections.analytics && (
                <div className="mt-1 space-y-1">
                  {analyticsItems.map((item) => {
                    const Icon = item.icon
                    const isActive = location.pathname === item.path
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2 mr-4 rounded-lg transition text-sm ${
                          isActive
                            ? 'bg-primary-600 text-white'
                            : 'text-gray-300 hover:bg-gray-800'
                        }`}
                      >
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Settings */}
            {settingsItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition text-sm ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <div className="mt-auto pt-4 border-t border-gray-800">
            <div className="mb-3 px-3">
              <p className="text-xs text-gray-400">مرحباً</p>
              <p className="text-sm font-semibold text-gray-300">{user?.name || 'Admin'}</p>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Overlay for mobile */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  )
}

export default Sidebar


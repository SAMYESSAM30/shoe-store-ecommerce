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
  FiX
} from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'

const Sidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, user } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const menuItems = [
    { path: '/', icon: FiLayout, label: 'لوحة التحكم' },
    { path: '/products', icon: FiPackage, label: 'المنتجات' },
    { path: '/categories', icon: FiTag, label: 'الفئات' },
    { path: '/brands', icon: FiAward, label: 'العلامات التجارية' },
    { path: '/orders', icon: FiShoppingCart, label: 'الطلبات' },
    { path: '/users', icon: FiUsers, label: 'المستخدمين' }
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
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-8">👟 لوحة التحكم</h1>
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="absolute bottom-0 w-full p-6 border-t border-gray-800">
          <div className="mb-4">
            <p className="text-sm text-gray-400">مرحباً</p>
            <p className="font-semibold">{user?.name}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-gray-800 rounded-lg transition"
          >
            <FiLogOut size={20} />
            <span>تسجيل الخروج</span>
          </button>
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


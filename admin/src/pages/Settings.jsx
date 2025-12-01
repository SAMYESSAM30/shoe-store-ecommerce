import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import { FiSave, FiMail, FiPhone, FiMapPin, FiGlobe, FiCreditCard, FiTruck, FiBell } from 'react-icons/fi'
import { toast } from 'react-hot-toast'

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general')
  const [loading, setLoading] = useState(false)
  const [settings, setSettings] = useState({
    general: {
      storeName: 'متجر الأحذية',
      storeEmail: 'info@shoestore.com',
      storePhone: '01234567890',
      storeAddress: 'القاهرة، مصر',
      currency: 'EGP',
      language: 'ar'
    },
    shipping: {
      freeShippingThreshold: 500,
      shippingCost: 50,
      shippingMethods: ['standard', 'express']
    },
    payment: {
      stripeEnabled: true,
      cashOnDelivery: true,
      bankTransfer: true
    },
    notifications: {
      emailNotifications: true,
      orderNotifications: true,
      lowStockAlerts: true
    }
  })

  const tabs = [
    { id: 'general', label: 'عام', icon: FiGlobe },
    { id: 'shipping', label: 'الشحن', icon: FiTruck },
    { id: 'payment', label: 'المدفوعات', icon: FiCreditCard },
    { id: 'notifications', label: 'الإشعارات', icon: FiBell }
  ]

  const handleSave = async () => {
    setLoading(true)
    try {
      // Save settings to backend
      await axios.put('/api/settings', settings)
      toast.success('تم حفظ الإعدادات بنجاح')
    } catch (error) {
      toast.error('فشل حفظ الإعدادات')
    } finally {
      setLoading(false)
    }
  }

  const updateSetting = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }))
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">الإعدادات</h1>
        <button
          onClick={handleSave}
          disabled={loading}
          className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
        >
          <FiSave />
          حفظ التغييرات
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 border-b-2 transition ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-md p-6"
      >
        {activeTab === 'general' && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">اسم المتجر</label>
              <input
                type="text"
                value={settings.general.storeName}
                onChange={(e) => updateSetting('general', 'storeName', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
              <div className="relative">
                <FiMail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={settings.general.storeEmail}
                  onChange={(e) => updateSetting('general', 'storeEmail', e.target.value)}
                  className="w-full px-4 py-2 pr-10 border rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">رقم الهاتف</label>
              <div className="relative">
                <FiPhone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  value={settings.general.storePhone}
                  onChange={(e) => updateSetting('general', 'storePhone', e.target.value)}
                  className="w-full px-4 py-2 pr-10 border rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">العنوان</label>
              <div className="relative">
                <FiMapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={settings.general.storeAddress}
                  onChange={(e) => updateSetting('general', 'storeAddress', e.target.value)}
                  className="w-full px-4 py-2 pr-10 border rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">العملة</label>
                <select
                  value={settings.general.currency}
                  onChange={(e) => updateSetting('general', 'currency', e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="EGP">جنيه مصري (EGP)</option>
                  <option value="USD">دولار (USD)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">اللغة</label>
                <select
                  value={settings.general.language}
                  onChange={(e) => updateSetting('general', 'language', e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'shipping' && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                الحد الأدنى للشحن المجاني (ج.م)
              </label>
              <input
                type="number"
                value={settings.shipping.freeShippingThreshold}
                onChange={(e) => updateSetting('shipping', 'freeShippingThreshold', Number(e.target.value))}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">تكلفة الشحن العادي (ج.م)</label>
              <input
                type="number"
                value={settings.shipping.shippingCost}
                onChange={(e) => updateSetting('shipping', 'shippingCost', Number(e.target.value))}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">طرق الشحن المتاحة</label>
              <div className="space-y-2 mt-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.shipping.shippingMethods.includes('standard')}
                    onChange={(e) => {
                      const methods = e.target.checked
                        ? [...settings.shipping.shippingMethods, 'standard']
                        : settings.shipping.shippingMethods.filter(m => m !== 'standard')
                      updateSetting('shipping', 'shippingMethods', methods)
                    }}
                    className="rounded"
                  />
                  <span>شحن عادي</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={settings.shipping.shippingMethods.includes('express')}
                    onChange={(e) => {
                      const methods = e.target.checked
                        ? [...settings.shipping.shippingMethods, 'express']
                        : settings.shipping.shippingMethods.filter(m => m !== 'express')
                      updateSetting('shipping', 'shippingMethods', methods)
                    }}
                    className="rounded"
                  />
                  <span>شحن سريع</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'payment' && (
          <div className="space-y-6">
            <div>
              <label className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">الدفع الإلكتروني (Stripe)</span>
                <input
                  type="checkbox"
                  checked={settings.payment.stripeEnabled}
                  onChange={(e) => updateSetting('payment', 'stripeEnabled', e.target.checked)}
                  className="rounded"
                />
              </label>
            </div>
            <div>
              <label className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">الدفع عند الاستلام</span>
                <input
                  type="checkbox"
                  checked={settings.payment.cashOnDelivery}
                  onChange={(e) => updateSetting('payment', 'cashOnDelivery', e.target.checked)}
                  className="rounded"
                />
              </label>
            </div>
            <div>
              <label className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">التحويل البنكي</span>
                <input
                  type="checkbox"
                  checked={settings.payment.bankTransfer}
                  onChange={(e) => updateSetting('payment', 'bankTransfer', e.target.checked)}
                  className="rounded"
                />
              </label>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <div>
              <label className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">الإشعارات عبر البريد الإلكتروني</span>
                <input
                  type="checkbox"
                  checked={settings.notifications.emailNotifications}
                  onChange={(e) => updateSetting('notifications', 'emailNotifications', e.target.checked)}
                  className="rounded"
                />
              </label>
            </div>
            <div>
              <label className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">إشعارات الطلبات الجديدة</span>
                <input
                  type="checkbox"
                  checked={settings.notifications.orderNotifications}
                  onChange={(e) => updateSetting('notifications', 'orderNotifications', e.target.checked)}
                  className="rounded"
                />
              </label>
            </div>
            <div>
              <label className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">تنبيهات المخزون المنخفض</span>
                <input
                  type="checkbox"
                  checked={settings.notifications.lowStockAlerts}
                  onChange={(e) => updateSetting('notifications', 'lowStockAlerts', e.target.checked)}
                  className="rounded"
                />
              </label>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default Settings


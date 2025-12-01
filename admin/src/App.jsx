import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useSelector } from 'react-redux'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Categories from './pages/Categories'
import Brands from './pages/Brands'
import Orders from './pages/Orders'
import Users from './pages/Users'
import Login from './pages/Login'
import Settings from './pages/Settings'
import Reports from './pages/Reports'
import Inventory from './pages/Inventory'
import Discounts from './pages/Discounts'
import Shipping from './pages/Shipping'
import Payments from './pages/Payments'
import Analytics from './pages/Analytics'
import Chat from './pages/Chat'

const ProtectedRoute = ({ children }) => {
  const { user, loading, isAuthenticated } = useSelector((state) => state.auth)
  
  if (loading) {
    return <div className="flex items-center justify-center h-screen">جاري التحميل...</div>
  }
  
  if (!isAuthenticated || !user || user.role !== 'admin') {
    return <Navigate to="/login" replace />
  }
  
  return children
}

function AppContent() {
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth)
  const [isRehydrated, setIsRehydrated] = useState(false)

  // Wait for Redux Persist to rehydrate
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsRehydrated(true)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  // Show loading during initial rehydration or when fetching user
  if (!isRehydrated || (loading && !user && !isAuthenticated)) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  // Only redirect to login if not authenticated and not currently on login page
  if (!isAuthenticated || !user || user.role !== 'admin') {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
            <Route path="/categories" element={<ProtectedRoute><Categories /></ProtectedRoute>} />
            <Route path="/brands" element={<ProtectedRoute><Brands /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
            <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
            <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
            <Route path="/discounts" element={<ProtectedRoute><Discounts /></ProtectedRoute>} />
            <Route path="/shipping" element={<ProtectedRoute><Shipping /></ProtectedRoute>} />
            <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
      <Toaster position="top-center" />
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App


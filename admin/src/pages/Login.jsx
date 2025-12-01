import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { useAuth } from '../hooks/useAuth'
import { toast } from 'react-hot-toast'

const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email('البريد الإلكتروني غير صحيح')
    .required('البريد الإلكتروني مطلوب'),
  password: Yup.string()
    .min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل')
    .required('كلمة المرور مطلوبة')
})

const Login = () => {
  const { login, loading, isAuthenticated, user } = useAuth()
  const navigate = useNavigate()

  // Redirect after successful login
  useEffect(() => {
    if (isAuthenticated && user && user.role === 'admin') {
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, user, navigate])

  const handleSubmit = async (values) => {
    try {
      const result = await login(values.email, values.password)
      if (result.type === 'auth/login/fulfilled') {
        toast.success('تم تسجيل الدخول بنجاح')
        // Wait a moment for state to update, then navigate
        setTimeout(() => {
          if (result.payload && result.payload.user && result.payload.user.role === 'admin') {
            navigate('/', { replace: true })
          }
        }, 200)
      } else if (result.type === 'auth/login/rejected') {
        toast.error(result.payload || 'فشل تسجيل الدخول')
      }
    } catch (error) {
      toast.error('فشل تسجيل الدخول')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 to-primary-800">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-lg shadow-xl p-8 mx-4"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">👟 لوحة التحكم</h1>
          <p className="text-gray-600">تسجيل الدخول للإدارة</p>
        </div>
        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={loginSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">البريد الإلكتروني</label>
                <Field
                  type="email"
                  name="email"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">كلمة المرور</label>
                <Field
                  type="password"
                  name="password"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1" />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading || isSubmitting}
                className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50"
              >
                {loading || isSubmitting ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
              </motion.button>
            </Form>
          )}
        </Formik>
      </motion.div>
    </div>
  )
}

export default Login


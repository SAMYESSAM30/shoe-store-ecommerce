import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-hot-toast'

const profileSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, 'الاسم يجب أن يكون 3 أحرف على الأقل')
    .required('الاسم مطلوب'),
  email: Yup.string()
    .email('البريد الإلكتروني غير صحيح')
    .required('البريد الإلكتروني مطلوب'),
  phone: Yup.string()
    .matches(/^01[0-2,5]{1}[0-9]{8}$/, 'رقم الهاتف غير صحيح')
    .required('رقم الهاتف مطلوب')
})

const Profile = () => {
  const { user, fetchUser } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/login')
    }
  }, [user, navigate])

  const handleSubmit = async (values) => {
    try {
      await axios.put('/api/users/profile', values)
      await fetchUser()
      toast.success('تم تحديث الملف الشخصي بنجاح')
    } catch (error) {
      toast.error(error.response?.data?.message || 'فشل تحديث الملف الشخصي')
    }
  }

  if (!user) {
    return null
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">الملف الشخصي</h1>
      
      <div className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-6">معلومات الحساب</h2>
          <Formik
            initialValues={{
              name: user.name || '',
              email: user.email || '',
              phone: user.phone || ''
            }}
            validationSchema={profileSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">الاسم</label>
                  <Field
                    type="text"
                    name="name"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">البريد الإلكتروني</label>
                  <Field
                    type="email"
                    name="email"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">رقم الهاتف</label>
                  <Field
                    type="tel"
                    name="phone"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <ErrorMessage name="phone" component="div" className="text-red-500 text-sm mt-1" />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50"
                >
                  {isSubmitting ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                </motion.button>
              </Form>
            )}
          </Formik>
        </motion.div>
      </div>
    </div>
  )
}

export default Profile

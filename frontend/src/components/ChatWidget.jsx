import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMessageCircle, FiX, FiSend, FiMinimize2 } from 'react-icons/fi'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-hot-toast'

const messageSchema = Yup.object().shape({
  message: Yup.string()
    .min(1, 'الرسالة لا يمكن أن تكون فارغة')
    .max(500, 'الرسالة طويلة جداً')
    .required('الرسالة مطلوبة')
})

const ChatWidget = () => {
  const { user } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const chatRef = useRef(null)

  useEffect(() => {
    if (isOpen && user) {
      fetchChat()
      // Poll for new messages every 3 seconds
      const interval = setInterval(fetchChat, 3000)
      return () => clearInterval(interval)
    }
  }, [isOpen, user])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const fetchChat = async () => {
    try {
      const { data } = await axios.get('/api/chat')
      setMessages(data.messages || [])
    } catch (error) {
      console.error('Error fetching chat:', error)
    }
  }

  const handleSendMessage = async (values, { resetForm }) => {
    if (!user) return

    setLoading(true)
    try {
      const { data } = await axios.post('/api/chat/message', {
        message: values.message
      })
      setMessages(data.messages || [])
      resetForm()
    } catch (error) {
      toast.error('فشل إرسال الرسالة')
    } finally {
      setLoading(false)
    }
  }

  if (!user) return null

  return (
    <>
      {/* Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 left-6 z-50 bg-primary-600 text-white p-4 rounded-full shadow-lg hover:bg-primary-700 transition-all hover:scale-110"
          >
            <FiMessageCircle size={24} />
            {messages.filter(m => m.sender === 'admin' && !m.read).length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                {messages.filter(m => m.sender === 'admin' && !m.read).length}
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={chatRef}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              height: isMinimized ? 'auto' : '600px'
            }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-6 z-50 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col"
            style={{ maxHeight: '600px' }}
          >
            {/* Header */}
            <div className="bg-primary-600 text-white p-4 rounded-t-lg flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FiMessageCircle size={20} />
                <h3 className="font-semibold">الدردشة المباشرة</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1 hover:bg-primary-700 rounded transition"
                >
                  <FiMinimize2 size={18} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-primary-700 rounded transition"
                >
                  <FiX size={18} />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                  {messages.length === 0 ? (
                    <div className="text-center text-gray-500 py-8">
                      <FiMessageCircle size={48} className="mx-auto mb-2 opacity-50" />
                      <p>ابدأ المحادثة معنا</p>
                    </div>
                  ) : (
                    messages.map((message, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-3 ${
                            message.sender === 'user'
                              ? 'bg-primary-600 text-white'
                              : 'bg-white text-gray-800 border border-gray-200'
                          }`}
                        >
                          <p className="text-sm">{message.message}</p>
                          <p
                            className={`text-xs mt-1 ${
                              message.sender === 'user'
                                ? 'text-primary-100'
                                : 'text-gray-500'
                            }`}
                          >
                            {new Date(message.timestamp).toLocaleTimeString('ar-EG', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </motion.div>
                    ))
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <Formik
                  initialValues={{ message: '' }}
                  validationSchema={messageSchema}
                  onSubmit={handleSendMessage}
                >
                  {({ isSubmitting }) => (
                    <Form className="p-4 border-t border-gray-200 bg-white">
                      <div className="flex gap-2">
                        <Field
                          type="text"
                          name="message"
                          placeholder="اكتب رسالتك..."
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          disabled={loading || isSubmitting}
                        />
                        <button
                          type="submit"
                          disabled={loading || isSubmitting}
                          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        >
                          <FiSend size={20} />
                        </button>
                      </div>
                      <ErrorMessage name="message" component="div" className="text-red-500 text-xs mt-1" />
                    </Form>
                  )}
                </Formik>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ChatWidget


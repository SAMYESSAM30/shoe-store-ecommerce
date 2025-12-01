import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import { FiSend, FiMessageCircle } from 'react-icons/fi'
import { toast } from 'react-hot-toast'

const messageSchema = Yup.object().shape({
  message: Yup.string()
    .min(1, 'الرسالة لا يمكن أن تكون فارغة')
    .max(500, 'الرسالة طويلة جداً')
    .required('الرسالة مطلوبة')
})

const Chat = () => {
  const [chats, setChats] = useState([])
  const [selectedChat, setSelectedChat] = useState(null)
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    fetchChats()
  }, [])

  useEffect(() => {
    if (selectedChat) {
      setMessages(selectedChat.messages || [])
      // Poll for new messages
      const interval = setInterval(async () => {
        await fetchChats() // Refresh to get updated messages
        // Update selected chat
        const { data } = await axios.get('/api/chat/all')
        const updatedChat = data.chats?.find(c => c._id === selectedChat._id)
        if (updatedChat) {
          setSelectedChat(updatedChat)
          setMessages(updatedChat.messages || [])
        }
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [selectedChat])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const fetchChats = async () => {
    try {
      const { data } = await axios.get('/api/chat/all')
      setChats(data.chats || [])
    } catch (error) {
      toast.error('فشل تحميل الدردشات')
    } finally {
      setLoading(false)
    }
  }

  const fetchChatMessages = async () => {
    if (!selectedChat) return
    try {
      // For admin, we need to get the chat by ID
      // Since we already have selectedChat with messages, use it directly
      setMessages(selectedChat.messages || [])
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  const handleSendReply = async (values, { resetForm }) => {
    if (!selectedChat) return

    setLoading(true)
    try {
      const { data } = await axios.post(`/api/chat/reply/${selectedChat._id}`, {
        message: values.message
      })
      resetForm()
      // Update messages immediately
      setMessages(data.messages || [])
      // Refresh chat list
      await fetchChats()
      // Update selected chat
      const response = await axios.get('/api/chat/all')
      const updatedChat = response.data.chats?.find(c => c._id === selectedChat._id)
      if (updatedChat) {
        setSelectedChat(updatedChat)
      }
    } catch (error) {
      toast.error('فشل إرسال الرسالة')
    } finally {
      setLoading(false)
    }
  }

  if (loading && chats.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="p-6 h-full flex gap-6">
      {/* Chats List */}
      <div className="w-80 bg-white rounded-lg shadow-md p-4">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <FiMessageCircle />
          الدردشات ({chats.length})
        </h2>
        <div className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
          {chats.map((chat) => {
            const lastMessage = chat.messages?.[chat.messages.length - 1]
            const unreadCount = chat.messages?.filter(
              m => m.sender === 'user' && !m.read
            ).length || 0

            return (
              <motion.div
                key={chat._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setSelectedChat(chat)}
                className={`p-3 rounded-lg cursor-pointer transition ${
                  selectedChat?._id === chat._id
                    ? 'bg-primary-100 border-2 border-primary-600'
                    : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold">{chat.user?.name || 'مستخدم'}</p>
                  {unreadCount > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 truncate">
                  {lastMessage?.message || 'لا توجد رسائل'}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {lastMessage
                    ? new Date(lastMessage.timestamp).toLocaleDateString('ar-EG')
                    : ''}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 bg-white rounded-lg shadow-md flex flex-col">
        {selectedChat ? (
          <>
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-bold">{selectedChat.user?.name || 'مستخدم'}</h3>
              <p className="text-sm text-gray-600">{selectedChat.user?.email}</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[70%] rounded-lg p-3 ${
                      message.sender === 'user'
                        ? 'bg-white text-gray-800 border border-gray-200'
                        : 'bg-primary-600 text-white'
                    }`}
                  >
                    <p className="text-sm">{message.message}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === 'user'
                          ? 'text-gray-500'
                          : 'text-primary-100'
                      }`}
                    >
                      {new Date(message.timestamp).toLocaleTimeString('ar-EG', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <Formik
              initialValues={{ message: '' }}
              validationSchema={messageSchema}
              onSubmit={handleSendReply}
            >
              {({ isSubmitting }) => (
                <Form className="p-4 border-t border-gray-200">
                  <div className="flex gap-2">
                    <Field
                      type="text"
                      name="message"
                      placeholder="اكتب ردك..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      disabled={loading || isSubmitting}
                    />
                    <button
                      type="submit"
                      disabled={loading || isSubmitting}
                      className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
                    >
                      <FiSend />
                      إرسال
                    </button>
                  </div>
                  <ErrorMessage name="message" component="div" className="text-red-500 text-xs mt-1" />
                </Form>
              )}
            </Formik>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <FiMessageCircle size={64} className="mx-auto mb-4 opacity-50" />
              <p>اختر دردشة للبدء</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Chat


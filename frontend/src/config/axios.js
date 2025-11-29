import axios from 'axios'

// Set base URL for API requests
// In development, Vite proxy handles this
// In production, we need to specify the backend URL
const API_BASE_URL = import.meta.env.PROD 
  ? 'http://localhost:5000' 
  : ''

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      // Don't redirect in frontend, let the app handle it
    }
    return Promise.reject(error)
  }
)

export default api


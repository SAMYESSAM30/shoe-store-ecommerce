import React from 'react'
import ReactDOM from 'react-dom/client'
import axios from 'axios'
import App from './App.jsx'
import './index.css'

// Configure axios baseURL
// In development, Vite proxy handles /api routes
// In production/preview, we need to specify the backend URL
const isProduction = import.meta.env.PROD
const isPreview = window.location.port === '4173' || window.location.port === '4174'
if (isProduction || isPreview) {
  axios.defaults.baseURL = 'http://localhost:5001'
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)


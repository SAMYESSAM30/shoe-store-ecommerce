import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// Set axios default baseURL
if (import.meta.env.PROD || window.location.port === '4174') {
  axios.defaults.baseURL = 'http://localhost:5001'
} else {
  axios.defaults.baseURL = '/api'
}

// Set token in axios headers
const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    localStorage.setItem('token', token)
  } else {
    delete axios.defaults.headers.common['Authorization']
    localStorage.removeItem('token')
  }
}

// Initialize token from localStorage
const token = localStorage.getItem('token')
if (token) {
  setAuthToken(token)
}

// Async thunks
export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data } = await axios.post('/api/auth/login', { email, password })
      if (data.user.role !== 'admin') {
        return rejectWithValue('ليس لديك صلاحية الدخول')
      }
      setAuthToken(data.token)
      return data
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'فشل تسجيل الدخول'
      )
    }
  }
)

export const fetchUser = createAsyncThunk(
  'auth/fetchUser',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        throw new Error('No token')
      }
      setAuthToken(token)
      const { data } = await axios.get('/api/users/profile')
      if (data.role !== 'admin') {
        setAuthToken(null)
        return rejectWithValue('Not an admin')
      }
      return data
    } catch (error) {
      setAuthToken(null)
      return rejectWithValue(null)
    }
  }
)

export const logout = createAsyncThunk('auth/logout', async () => {
  setAuthToken(null)
  return null
})

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: token || null,
    loading: false,
    error: null,
    isAuthenticated: false
  },
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setCredentials: (state, action) => {
      const { user, token } = action.payload
      state.user = user
      state.token = token
      state.isAuthenticated = true
      setAuthToken(token)
    }
  },
  extraReducers: (builder) => {
    // Handle REHYDRATE from redux-persist
    builder.addCase('persist/REHYDRATE', (state, action) => {
      if (action.payload && action.payload.auth) {
        const { user, token, isAuthenticated } = action.payload.auth
        if (token && user && isAuthenticated) {
          state.user = user
          state.token = token
          state.isAuthenticated = isAuthenticated
          setAuthToken(token)
        }
      }
    })

    // Login
    builder
      .addCase(login.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        state.isAuthenticated = true
        state.error = null
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.isAuthenticated = false
        state.user = null
        state.token = null
      })

    // Fetch User
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.isAuthenticated = true
        state.error = null
      })
      .addCase(fetchUser.rejected, (state) => {
        state.loading = false
        state.user = null
        state.token = null
        state.isAuthenticated = false
      })

    // Logout
    builder
      .addCase(logout.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.error = null
      })
  }
})

export const { clearError, setCredentials } = authSlice.actions
export default authSlice.reducer


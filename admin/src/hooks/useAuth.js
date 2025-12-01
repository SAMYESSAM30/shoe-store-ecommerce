import { useSelector, useDispatch } from 'react-redux'
import { login, logout, fetchUser, clearError } from '../store/slices/authSlice'
import { useEffect } from 'react'

export const useAuth = () => {
  const dispatch = useDispatch()
  const { user, token, loading, error, isAuthenticated } = useSelector(
    (state) => state.auth
  )

  useEffect(() => {
    // Fetch user on mount if token exists but user is not loaded
    if (token && !user && !loading) {
      dispatch(fetchUser())
    }
  }, []) // Only run once on mount

  const handleLogin = async (email, password) => {
    return dispatch(login({ email, password }))
  }

  const handleLogout = () => {
    dispatch(logout())
  }

  const handleFetchUser = () => {
    return dispatch(fetchUser())
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    login: handleLogin,
    logout: handleLogout,
    fetchUser: handleFetchUser,
    clearError: () => dispatch(clearError())
  }
}


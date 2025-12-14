import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  /**
   * Check authentication status from localStorage
   */
  const checkAuthStatus = useCallback(async () => {
    const token = localStorage.getItem('token')
    
    if (!token) {
      setUser(null)
      setIsAuthenticated(false)
      setLoading(false)
      return
    }

    try {
      // Verify token and get user data
      const response = await authService.verifyToken()
      const userData = response.data?.user || response.data
      
      setUser(userData)
      setIsAuthenticated(true)
    } catch (error) {
      // Token is invalid, clear it
      localStorage.removeItem('token')
      setUser(null)
      setIsAuthenticated(false)
    } finally {
      setLoading(false)
    }
  }, [])

  /**
   * Initialize auth state on mount
   */
  useEffect(() => {
    checkAuthStatus()
  }, [checkAuthStatus])

  /**
   * Listen for storage changes (e.g., token removed in another tab)
   */
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'token') {
        if (!e.newValue) {
          // Token was removed
          setUser(null)
          setIsAuthenticated(false)
        } else {
          // Token was added, verify it
          checkAuthStatus()
        }
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [checkAuthStatus])

  /**
   * Login function
   * @param {object} credentials - { email, password }
   * @returns {Promise<{success: boolean, error?: string}>}
   */
  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials)
      const { user: userData, token } = response.data

      if (!token) {
        return {
          success: false,
          error: 'No token received from server',
        }
      }

      // Store token in localStorage
      localStorage.setItem('token', token)

      // Update state
      setUser(userData || { email: credentials.email })
      setIsAuthenticated(true)

      return { success: true }
    } catch (error) {
      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          'Login failed',
      }
    }
  }

  /**
   * Register function
   * @param {object} userData - { name, email, password }
   * @returns {Promise<{success: boolean, error?: string}>}
   */
  const register = async (userData) => {
    try {
      const response = await authService.register(userData)
      const { user: newUser, token } = response.data

      if (!token) {
        return {
          success: false,
          error: 'No token received from server',
        }
      }

      // Store token in localStorage
      localStorage.setItem('token', token)

      // Update state
      setUser(newUser || { email: userData.email, name: userData.name })
      setIsAuthenticated(true)

      return { success: true }
    } catch (error) {
      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          'Registration failed',
      }
    }
  }

  /**
   * Logout function
   * Clears token from localStorage and resets auth state
   */
  const logout = async () => {
    try {
      // Call logout API if token exists
      const token = localStorage.getItem('token')
      if (token) {
        await authService.logout()
      }
    } catch (error) {
      // Even if API call fails, clear local state
      console.error('Logout API error:', error)
    } finally {
      // Clear token from localStorage
      localStorage.removeItem('token')

      // Reset state
      setUser(null)
      setIsAuthenticated(false)
    }
  }

  /**
   * Update user data in context
   * @param {object} userData - Updated user data
   */
  const updateUser = useCallback((userData) => {
    setUser((prevUser) => ({
      ...prevUser,
      ...userData,
    }))
  }, [])

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    updateUser,
    checkAuthStatus,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * Custom hook to use AuthContext
 * @returns {object} Auth context value
 * @throws {Error} If used outside AuthProvider
 */
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}


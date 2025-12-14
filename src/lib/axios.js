import axios from 'axios'

// Base URL configuration
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

// Create an axios instance with default configuration
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - Attach JWT token from localStorage
apiClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem('token')
    
    // Attach token to request headers if available
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - Handle API errors globally
apiClient.interceptors.response.use(
  (response) => {
    // Return successful response as-is
    return response
  },
  (error) => {
    // Handle different error scenarios
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response

      switch (status) {
        case 401:
          // Unauthorized - Clear token and redirect to login
          localStorage.removeItem('token')
          // Only redirect if not already on login/signup page
          if (!window.location.pathname.includes('/login') && 
              !window.location.pathname.includes('/signup')) {
            window.location.href = '/login'
          }
          break
        case 403:
          // Forbidden
          console.error('Access forbidden:', data?.message || 'You do not have permission')
          break
        case 404:
          // Not found
          console.error('Resource not found:', data?.message || 'The requested resource was not found')
          break
        case 422:
          // Validation error
          console.error('Validation error:', data?.message || 'Invalid data provided')
          break
        case 500:
          // Server error
          console.error('Server error:', data?.message || 'Internal server error')
          break
        default:
          console.error('API error:', data?.message || 'An error occurred')
      }
    } else if (error.request) {
      // Request was made but no response received
      console.error('Network error:', 'No response from server. Please check your connection.')
    } else {
      // Something else happened
      console.error('Error:', error.message || 'An unexpected error occurred')
    }

    // Return the error to be handled by the calling function
    return Promise.reject(error)
  }
)

export default apiClient


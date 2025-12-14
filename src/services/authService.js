import { post, get } from './api'

export const authService = {
  /**
   * Login user
   * @param {object} credentials - { email, password }
   * @returns {Promise} Response with token and user data
   */
  async login(credentials) {
    return post('/auth/login', credentials)
  },

  /**
   * Register new user
   * @param {object} userData - { name, email, password }
   * @returns {Promise} Response with token and user data
   */
  async register(userData) {
    return post('/auth/register', userData)
  },

  /**
   * Logout user
   * @returns {Promise} Response
   */
  async logout() {
    return post('/auth/logout')
  },

  /**
   * Verify JWT token
   * @returns {Promise} Response with user data
   */
  async verifyToken() {
    return get('/auth/verify')
  },

  /**
   * Refresh JWT token
   * @returns {Promise} Response with new token
   */
  async refreshToken() {
    return post('/auth/refresh')
  },
}


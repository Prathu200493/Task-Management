import { get, put } from './api'

export const userService = {
  /**
   * Get user profile
   * @returns {Promise} Response with user profile data
   */
  async getProfile() {
    return get('/users/profile')
  },

  /**
   * Update user profile
   * @param {object} userData - User data to update
   * @returns {Promise} Response with updated user data
   */
  async updateProfile(userData) {
    return put('/users/profile', userData)
  },

  /**
   * Change user password
   * @param {object} passwordData - { currentPassword, newPassword }
   * @returns {Promise} Response
   */
  async changePassword(passwordData) {
    return put('/users/password', passwordData)
  },
}


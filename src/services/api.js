import apiClient from '../lib/axios'

/**
 * Centralized API service with reusable methods
 * All API calls go through this service for consistent error handling
 */

/**
 * Generic GET request
 * @param {string} url - API endpoint
 * @param {object} config - Axios request config
 * @returns {Promise} Axios response
 */
export const get = async (url, config = {}) => {
  try {
    const response = await apiClient.get(url, config)
    return response
  } catch (error) {
    throw error
  }
}

/**
 * Generic POST request
 * @param {string} url - API endpoint
 * @param {object} data - Request payload
 * @param {object} config - Axios request config
 * @returns {Promise} Axios response
 */
export const post = async (url, data, config = {}) => {
  try {
    const response = await apiClient.post(url, data, config)
    return response
  } catch (error) {
    throw error
  }
}

/**
 * Generic PUT request
 * @param {string} url - API endpoint
 * @param {object} data - Request payload
 * @param {object} config - Axios request config
 * @returns {Promise} Axios response
 */
export const put = async (url, data, config = {}) => {
  try {
    const response = await apiClient.put(url, data, config)
    return response
  } catch (error) {
    throw error
  }
}

/**
 * Generic PATCH request
 * @param {string} url - API endpoint
 * @param {object} data - Request payload
 * @param {object} config - Axios request config
 * @returns {Promise} Axios response
 */
export const patch = async (url, data, config = {}) => {
  try {
    const response = await apiClient.patch(url, data, config)
    return response
  } catch (error) {
    throw error
  }
}

/**
 * Generic DELETE request
 * @param {string} url - API endpoint
 * @param {object} config - Axios request config
 * @returns {Promise} Axios response
 */
export const del = async (url, config = {}) => {
  try {
    const response = await apiClient.delete(url, config)
    return response
  } catch (error) {
    throw error
  }
}

/**
 * Generic request method (for custom requests)
 * @param {object} config - Axios request config
 * @returns {Promise} Axios response
 */
export const request = async (config) => {
  try {
    const response = await apiClient.request(config)
    return response
  } catch (error) {
    throw error
  }
}

// Export the apiClient for advanced use cases
export { default as apiClient } from '../lib/axios'


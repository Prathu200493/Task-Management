/**
 * Extract user-friendly error message from API error
 * @param {Error} error - Axios error object
 * @param {string} defaultMessage - Default message if error can't be parsed
 * @returns {string} User-friendly error message
 */
export function getErrorMessage(error, defaultMessage = 'An error occurred. Please try again.') {
  if (!error) {
    return defaultMessage
  }

  // Network error - no response from server
  if (error.request && !error.response) {
    return 'Unable to connect to the server. Please check your internet connection and try again.'
  }

  // Server responded with error
  if (error.response) {
    const { status, data } = error.response

    // Try to get error message from response
    const errorMessage =
      data?.message ||
      data?.error ||
      data?.errors?.[0]?.message ||
      data?.errors?.[0]

    if (errorMessage) {
      return errorMessage
    }

    // Fallback to status-based messages
    switch (status) {
      case 400:
        return 'Invalid request. Please check your input and try again.'
      case 401:
        return 'You are not authorized. Please log in and try again.'
      case 403:
        return 'You do not have permission to perform this action.'
      case 404:
        return 'The requested resource was not found.'
      case 422:
        return 'Validation failed. Please check your input and try again.'
      case 429:
        return 'Too many requests. Please wait a moment and try again.'
      case 500:
        return 'Server error. Please try again later.'
      case 502:
      case 503:
      case 504:
        return 'Service temporarily unavailable. Please try again later.'
      default:
        return `An error occurred (${status}). Please try again.`
    }
  }

  // Generic error message
  if (error.message) {
    return error.message
  }

  return defaultMessage
}

/**
 * Check if error is a network error
 * @param {Error} error - Error object
 * @returns {boolean} True if network error
 */
export function isNetworkError(error) {
  return error?.request && !error?.response
}

/**
 * Check if error is a validation error
 * @param {Error} error - Error object
 * @returns {boolean} True if validation error
 */
export function isValidationError(error) {
  return error?.response?.status === 422
}


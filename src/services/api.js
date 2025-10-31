/**
 * Base API configuration using native fetch
 */

import { API_CONFIG, STORAGE_KEYS, ERROR_MESSAGES } from '../utils/constants';
import { getToken, clearAuth } from '../utils/helpers';

/**
 * Base fetch wrapper with authentication and error handling
 */
const apiFetch = async (url, options = {}) => {
  const token = getToken();
  
  // Default headers
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  
  // Add authorization header if token exists
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  // Construct full URL
  const fullUrl = `${API_CONFIG.BASE_URL}${url}`;
  
  // Configure fetch options
  const fetchOptions = {
    ...options,
    headers,
  };
  
  try {
    // Add timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
    
    const response = await fetch(fullUrl, {
      ...fetchOptions,
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    // Handle different status codes
    if (!response.ok) {
      return handleErrorResponse(response);
    }
    
    // Parse JSON response
    const data = await response.json();
    return { success: true, data };
    
  } catch (error) {
    // Handle fetch errors
    return handleFetchError(error);
  }
};

/**
 * Handle HTTP error responses
 */
const handleErrorResponse = async (response) => {
  const status = response.status;
  
  try {
    const errorData = await response.json();
    
    switch (status) {
      case 400:
        return {
          success: false,
          error: errorData.message || ERROR_MESSAGES.VALIDATION_ERROR,
          validationErrors: errorData.validationErrors,
        };
      
      case 401:
        clearAuth();
        window.location.href = '/login';
        return {
          success: false,
          error: ERROR_MESSAGES.AUTH_ERROR,
        };
      
      case 403:
        return {
          success: false,
          error: ERROR_MESSAGES.FORBIDDEN,
        };
      
      case 404:
        return {
          success: false,
          error: errorData.message || ERROR_MESSAGES.NOT_FOUND,
        };
      
      case 500:
      default:
        return {
          success: false,
          error: ERROR_MESSAGES.SERVER_ERROR,
        };
    }
  } catch (parseError) {
    return {
      success: false,
      error: ERROR_MESSAGES.SERVER_ERROR,
    };
  }
};

/**
 * Handle fetch errors (network, timeout, etc.)
 */
const handleFetchError = (error) => {
  if (error.name === 'AbortError') {
    return {
      success: false,
      error: 'Request timeout. Please try again.',
    };
  }
  
  return {
    success: false,
    error: ERROR_MESSAGES.NETWORK_ERROR,
  };
};

/**
 * HTTP Methods
 */
export const api = {
  /**
   * GET request
   */
  get: (url, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const fullUrl = queryString ? `${url}?${queryString}` : url;
    
    return apiFetch(fullUrl, {
      method: 'GET',
    });
  },
  
  /**
   * POST request
   */
  post: (url, data = {}) => {
    return apiFetch(url, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  
  /**
   * PUT request
   */
  put: (url, data = {}) => {
    return apiFetch(url, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  
  /**
   * DELETE request
   */
  delete: (url) => {
    return apiFetch(url, {
      method: 'DELETE',
    });
  },
};

export default api;

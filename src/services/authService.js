/**
 * Authentication service
 */

import { api } from './api';
import { API_ENDPOINTS, STORAGE_KEYS } from '../utils/constants';

/**
 * Login user
 */
export const login = async (credentials) => {
  try {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    
    if (response.success && response.data) {
      // Extract token and user data from response
      const { jwtToken, username, roles } = response.data.data || response.data;
      
      // Store in localStorage
      localStorage.setItem(STORAGE_KEYS.TOKEN, jwtToken);
      localStorage.setItem(STORAGE_KEYS.USERNAME, username);
      localStorage.setItem(STORAGE_KEYS.ROLES, JSON.stringify(roles));
      
      return {
        success: true,
        data: { jwtToken, username, roles },
      };
    }
    
    return response;
  } catch (error) {
    return {
      success: false,
      error: 'Login failed. Please try again.',
    };
  }
};

/**
 * Register new user
 */
export const register = async (userData) => {
  try {
    const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, userData);
    return response;
  } catch (error) {
    return {
      success: false,
      error: 'Registration failed. Please try again.',
    };
  }
};

/**
 * Logout user
 */
export const logout = () => {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USERNAME);
  localStorage.removeItem(STORAGE_KEYS.ROLES);
  localStorage.removeItem(STORAGE_KEYS.USER);
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
  
  if (!token) return false;
  
  try {
    // Simple JWT expiry check
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expiryTime = payload.exp * 1000;
    
    if (Date.now() >= expiryTime) {
      logout();
      return false;
    }
    
    return true;
  } catch (error) {
    logout();
    return false;
  }
};

/**
 * Get current user data
 */
export const getCurrentUser = () => {
  const username = localStorage.getItem(STORAGE_KEYS.USERNAME);
  const rolesStr = localStorage.getItem(STORAGE_KEYS.ROLES);
  
  if (!username) return null;
  
  try {
    const roles = JSON.parse(rolesStr);
    return { username, roles };
  } catch (error) {
    return { username, roles: [] };
  }
};

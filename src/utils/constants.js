/**
 * Application-wide constants
 */

export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080',
  TIMEOUT: parseInt(process.env.REACT_APP_API_TIMEOUT) || 10000,
  ITEMS_PER_PAGE: parseInt(process.env.REACT_APP_ITEMS_PER_PAGE) || 20,
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/public/signin',
    REGISTER: '/api/auth/register',
  },
  RECIPES: {
    SEARCH: '/api/recipes/search',
    GET_BY_ID: '/api/recipes',
    CUISINES: '/api/recipes/cuisines',
    COUNT: '/api/recipes/count',
  },
};

export const STORAGE_KEYS = {
  TOKEN: 'recipe_auth_token',
  USER: 'recipe_user_data',
  USERNAME: 'recipe_username',
  ROLES: 'recipe_roles',
};

export const SORT_OPTIONS = {
  DEFAULT: 'default',
  COOK_TIME_ASC: 'cookTime-asc',
  COOK_TIME_DESC: 'cookTime-desc',
  RATING_DESC: 'rating-desc',
  NAME_ASC: 'name-asc',
};

export const MIN_SEARCH_LENGTH = 3;

export const DEBOUNCE_DELAY = 500;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  AUTH_ERROR: 'Authentication failed. Please login again.',
  NOT_FOUND: 'Resource not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  FORBIDDEN: 'You do not have permission to access this resource.',
};

export const BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 1024,
  DESKTOP: 1280,
};

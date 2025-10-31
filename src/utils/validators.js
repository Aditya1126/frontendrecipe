/**
 * Input validation utilities
 */

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * Minimum 6 characters
 */
export const isValidPassword = (password) => {
  return password && password.length >= 6;
};

/**
 * Validate username
 * Minimum 3 characters, alphanumeric and underscore only
 */
export const isValidUsername = (username) => {
  const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
  return usernameRegex.test(username);
};

/**
 * Validate search query
 * Minimum 3 characters
 */
export const isValidSearchQuery = (query) => {
  return query && query.trim().length >= 3;
};

/**
 * Sanitize input to prevent XSS
 */
export const sanitizeInput = (input) => {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
};

/**
 * Validate name (firstName, lastName)
 * Minimum 2 characters, letters only
 */
export const isValidName = (name) => {
  const nameRegex = /^[a-zA-Z]{2,}$/;
  return nameRegex.test(name);
};

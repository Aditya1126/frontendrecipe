/**
 * Helper utility functions
 */

/**
 * Format time in minutes to human-readable format
 */
export const formatCookTime = (minutes) => {
  if (!minutes) return 'N/A';
  
  if (minutes < 60) {
    return `${minutes} min`;
  }
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (mins === 0) {
    return `${hours} hr`;
  }
  
  return `${hours} hr ${mins} min`;
};

/**
 * Get unique tags from recipes array
 */
export const getUniqueTags = (recipes) => {
  if (!recipes || recipes.length === 0) return [];
  
  const allTags = recipes.flatMap((recipe) => recipe.tags || []);
  return [...new Set(allTags)].sort();
};

/**
 * Sort recipes based on selected option
 */
export const sortRecipes = (recipes, sortOption) => {
  const recipesCopy = [...recipes];
  
  switch (sortOption) {
    case 'cookTime-asc':
      return recipesCopy.sort((a, b) => 
        (a.cookTimeMinutes || 0) - (b.cookTimeMinutes || 0)
      );
    
    case 'cookTime-desc':
      return recipesCopy.sort((a, b) => 
        (b.cookTimeMinutes || 0) - (a.cookTimeMinutes || 0)
      );
    
    case 'rating-desc':
      return recipesCopy.sort((a, b) => 
        (b.rating || 0) - (a.rating || 0)
      );
    
    case 'name-asc':
      return recipesCopy.sort((a, b) => 
        (a.name || '').localeCompare(b.name || '')
      );
    
    default:
      return recipesCopy;
  }
};

/**
 * Filter recipes by tags
 */
export const filterRecipesByTags = (recipes, selectedTags) => {
  if (!selectedTags || selectedTags.length === 0 || selectedTags.includes('all')) {
    return recipes;
  }
  
  return recipes.filter((recipe) =>
    recipe.tags && recipe.tags.some((tag) => selectedTags.includes(tag))
  );
};

/**
 * Truncate text to specified length
 */
export const truncateText = (text, maxLength) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Get rating stars (filled/empty)
 */
export const getRatingStars = (rating) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  
  return {
    full: fullStars,
    half: hasHalfStar ? 1 : 0,
    empty: emptyStars,
  };
};

/**
 * Debounce function
 */
export const debounce = (func, delay) => {
  let timeoutId;
  
  return (...args) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  const token = localStorage.getItem('recipe_auth_token');
  
  if (!token) return false;
  
  try {
    // Check if token is expired (simple JWT decode)
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expiryTime = payload.exp * 1000; // Convert to milliseconds
    
    return Date.now() < expiryTime;
  } catch (error) {
    return false;
  }
};

/**
 * Get stored token
 */
export const getToken = () => {
  return localStorage.getItem('recipe_auth_token');
};

/**
 * Clear authentication data
 */
export const clearAuth = () => {
  localStorage.removeItem('recipe_auth_token');
  localStorage.removeItem('recipe_user_data');
  localStorage.removeItem('recipe_username');
  localStorage.removeItem('recipe_roles');
};

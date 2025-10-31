/**
 * Recipe service
 */

import { api } from './api';
import { API_ENDPOINTS, API_CONFIG } from '../utils/constants';

/**
 * Search recipes by query
 */
export const searchRecipes = async (query, page = 0, size = API_CONFIG.ITEMS_PER_PAGE) => {
  try {
    const params = {
      q: query,
      page,
      size,
    };
    
    const response = await api.get(API_ENDPOINTS.RECIPES.SEARCH, params);
    return response;
  } catch (error) {
    return {
      success: false,
      error: 'Failed to search recipes. Please try again.',
    };
  }
};

/**
 * Get recipe by ID
 */
export const getRecipeById = async (id) => {
  try {
    const response = await api.get(`${API_ENDPOINTS.RECIPES.GET_BY_ID}/${id}`);
    return response;
  } catch (error) {
    return {
      success: false,
      error: 'Failed to fetch recipe details. Please try again.',
    };
  }
};

/**
 * Get all available cuisines
 */
export const getAllCuisines = async () => {
  try {
    const response = await api.get(API_ENDPOINTS.RECIPES.CUISINES);
    return response;
  } catch (error) {
    return {
      success: false,
      error: 'Failed to fetch cuisines.',
      data: [],
    };
  }
};

/**
 * Get total recipe count
 */
export const getRecipeCount = async () => {
  try {
    const response = await api.get(API_ENDPOINTS.RECIPES.COUNT);
    return response;
  } catch (error) {
    return {
      success: false,
      error: 'Failed to fetch recipe count.',
      data: 0,
    };
  }
};

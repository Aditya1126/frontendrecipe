/**
 * Recipe Context Provider
 * Manages recipe data and search state
 */

import React, { createContext, useState, useCallback } from 'react';
import { searchRecipes as searchRecipesService } from '../services/recipeService';
import { sortRecipes, filterRecipesByTags, getUniqueTags } from '../utils/helpers';

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [originalRecipes, setOriginalRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('default');
  const [selectedTags, setSelectedTags] = useState(['all']);
  const [availableTags, setAvailableTags] = useState([]);
  const [totalCount, setTotalCount] = useState(0);

  /**
   * Search recipes from backend
   */
  const searchRecipes = useCallback(async (query, page = 0, size = 20) => {
    setIsLoading(true);
    setError(null);
    setSearchQuery(query);

    try {
      const response = await searchRecipesService(query, page, size);

      if (response.success && response.data) {
        const recipesData = response.data.content || [];
        setOriginalRecipes(recipesData);
        setRecipes(recipesData);
        setTotalCount(response.data.totalElements || 0);
        
        // Extract unique tags
        const tags = getUniqueTags(recipesData);
        setAvailableTags(tags);
        
        // Reset filters
        setSortOption('default');
        setSelectedTags(['all']);
        
        return { success: true, count: recipesData.length };
      } else {
        setError(response.error || 'Failed to search recipes');
        return { success: false, error: response.error };
      }
    } catch (err) {
      const errorMessage = 'Search failed. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Apply client-side sorting
   */
  const applySorting = useCallback((option) => {
    setSortOption(option);
    const sortedRecipes = sortRecipes(recipes, option);
    setRecipes(sortedRecipes);
  }, [recipes]);

  /**
   * Apply client-side filtering by tags
   */
  const applyTagFilter = useCallback((tags) => {
    setSelectedTags(tags);
    
    let filteredRecipes = filterRecipesByTags(originalRecipes, tags);
    
    // Apply current sort to filtered recipes
    if (sortOption !== 'default') {
      filteredRecipes = sortRecipes(filteredRecipes, sortOption);
    }
    
    setRecipes(filteredRecipes);
  }, [originalRecipes, sortOption]);

  /**
   * Reset all filters
   */
  const resetFilters = useCallback(() => {
    setSortOption('default');
    setSelectedTags(['all']);
    setRecipes(originalRecipes);
  }, [originalRecipes]);

  /**
   * Clear error
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * Clear search results
   */
  const clearSearch = useCallback(() => {
    setRecipes([]);
    setOriginalRecipes([]);
    setSearchQuery('');
    setTotalCount(0);
    setAvailableTags([]);
    resetFilters();
  }, [resetFilters]);

  const value = {
    recipes,
    originalRecipes,
    isLoading,
    error,
    searchQuery,
    sortOption,
    selectedTags,
    availableTags,
    totalCount,
    searchRecipes,
    applySorting,
    applyTagFilter,
    resetFilters,
    clearError,
    clearSearch,
  };

  return <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>;
};

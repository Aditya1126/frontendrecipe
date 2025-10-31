/**
 * HomePage Component
 * Main search and results page
 */

import React, { useEffect } from 'react';
import { useRecipes } from '../../../hooks/useRecipes';
import SearchSection from '../../organisms/SearchSection/SearchSection';
import RecipeGrid from '../../organisms/RecipeGrid/RecipeGrid';
import styles from './HomePage.module.css';

const HomePage = () => {
  const { recipes, isLoading, error, clearSearch } = useRecipes();

  useEffect(() => {
    // Clear search on component mount
    return () => {
      // Cleanup if needed
    };
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Find Your Perfect Recipe</h1>
        <p className={styles.subtitle}>
          Search through thousands of delicious recipes from around the world
        </p>
      </div>

      <SearchSection />

      <RecipeGrid recipes={recipes} isLoading={isLoading} error={error} />
    </div>
  );
};

export default HomePage;

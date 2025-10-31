/**
 * RecipeGrid Organism Component
 * Grid layout for displaying recipe cards
 */

import React from 'react';
import RecipeCard from '../../molecules/RecipeCard/RecipeCard';
import Spinner from '../../atoms/Spinner/Spinner';
import styles from './RecipeGrid.module.css';

const RecipeGrid = ({ recipes, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <Spinner size="large" />
        <p>Searching for delicious recipes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <span className={styles.errorIcon}>⚠️</span>
        <h3>Oops! Something went wrong</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <span className={styles.emptyIcon}>🔍</span>
        <h3>No recipes found</h3>
        <p>Try searching with different keywords</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
};

export default RecipeGrid;

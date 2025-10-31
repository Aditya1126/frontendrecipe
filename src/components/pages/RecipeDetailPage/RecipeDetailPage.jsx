/**
 * RecipeDetailPage Component
 * Detailed recipe view (lazy loaded)
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRecipeById } from '../../../services/recipeService';
import RecipeDetail from '../../organisms/RecipeDetail/RecipeDetail';
import Spinner from '../../atoms/Spinner/Spinner';
import Button from '../../atoms/Button/Button';
import styles from './RecipeDetailPage.module.css';

const RecipeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getRecipeById(id);

        if (response.success) {
          setRecipe(response.data);
        } else {
          setError(response.error || 'Failed to load recipe');
        }
      } catch (err) {
        setError('Failed to load recipe. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const handleBack = () => {
    navigate('/home');
  };

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <Spinner size="large" />
        <p>Loading recipe details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <span className={styles.errorIcon}>⚠️</span>
        <h2>Oops! Something went wrong</h2>
        <p>{error}</p>
        <Button onClick={handleBack}>Back to Search</Button>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className={styles.errorContainer}>
        <span className={styles.errorIcon}>🔍</span>
        <h2>Recipe not found</h2>
        <Button onClick={handleBack}>Back to Search</Button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.backButton}>
        <Button variant="outline" onClick={handleBack}>
          ← Back to Search
        </Button>
      </div>
      
      <RecipeDetail recipe={recipe} />
    </div>
  );
};

export default RecipeDetailPage;

/**
 * RecipeDetail Organism Component
 * Displays complete recipe details
 */

import React from 'react';
import LazyImage from '../../atoms/LazyImage/LazyImage';
import Badge from '../../atoms/Badge/Badge';
import { formatCookTime } from '../../../utils/helpers';
import styles from './RecipeDetail.module.css';

const RecipeDetail = ({ recipe }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i}>⭐</span>);
    }
    
    return stars;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.imageSection}>
          <LazyImage
            src={recipe.image}
            alt={recipe.name}
            className={styles.image}
          />
        </div>

        <div className={styles.infoSection}>
          <h1 className={styles.title}>{recipe.name}</h1>

          {recipe.rating && (
            <div className={styles.rating}>
              {renderStars(recipe.rating)}
              <span className={styles.ratingValue}>{recipe.rating}</span>
              {recipe.reviewCount && (
                <span className={styles.reviewCount}>
                  ({recipe.reviewCount} reviews)
                </span>
              )}
            </div>
          )}

          <div className={styles.metadata}>
            {recipe.cuisine && (
              <div className={styles.metaItem}>
                <span className={styles.metaIcon}>🍽️</span>
                <span>{recipe.cuisine}</span>
              </div>
            )}

            {recipe.difficulty && (
              <div className={styles.metaItem}>
                <span className={styles.metaIcon}>😊</span>
                <Badge variant={
                  recipe.difficulty === 'Easy' ? 'success' :
                  recipe.difficulty === 'Medium' ? 'warning' : 'danger'
                }>
                  {recipe.difficulty}
                </Badge>
              </div>
            )}

            {recipe.prepTimeMinutes && (
              <div className={styles.metaItem}>
                <span className={styles.metaIcon}>⏱️</span>
                <span>Prep: {formatCookTime(recipe.prepTimeMinutes)}</span>
              </div>
            )}

            {recipe.cookTimeMinutes && (
              <div className={styles.metaItem}>
                <span className={styles.metaIcon}>🔥</span>
                <span>Cook: {formatCookTime(recipe.cookTimeMinutes)}</span>
              </div>
            )}

            {recipe.servings && (
              <div className={styles.metaItem}>
                <span className={styles.metaIcon}>👥</span>
                <span>{recipe.servings} servings</span>
              </div>
            )}

            {recipe.caloriesPerServing && (
              <div className={styles.metaItem}>
                <span className={styles.metaIcon}>⚡</span>
                <span>{recipe.caloriesPerServing} cal/serving</span>
              </div>
            )}
          </div>

          {recipe.tags && recipe.tags.length > 0 && (
            <div className={styles.tags}>
              <strong>Tags:</strong>
              <div className={styles.tagList}>
                {recipe.tags.map((tag, index) => (
                  <Badge key={index} variant="primary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={styles.content}>
        {recipe.ingredients && recipe.ingredients.length > 0 && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>📝 Ingredients</h2>
            <ul className={styles.ingredientList}>
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className={styles.ingredient}>
                  <input type="checkbox" id={`ingredient-${index}`} />
                  <label htmlFor={`ingredient-${index}`}>{ingredient}</label>
                </li>
              ))}
            </ul>
          </div>
        )}

        {recipe.instructions && recipe.instructions.length > 0 && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>👨‍🍳 Instructions</h2>
            <ol className={styles.instructionList}>
              {recipe.instructions.map((instruction, index) => (
                <li key={index} className={styles.instruction}>
                  <span className={styles.stepNumber}>{index + 1}</span>
                  <p>{instruction}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeDetail;

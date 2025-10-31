/**
 * RecipeCard Molecule Component
 * Displays recipe summary in grid
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import LazyImage from '../../atoms/LazyImage/LazyImage';
import Badge from '../../atoms/Badge/Badge';
import Button from '../../atoms/Button/Button';
import { formatCookTime } from '../../../utils/helpers';
import styles from './RecipeCard.module.css';

const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/recipe/${recipe.id}`);
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const stars = [];
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i}>⭐</span>);
    }
    
    return stars;
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <LazyImage
          src={recipe.image}
          alt={recipe.name}
          placeholder="https://via.placeholder.com/300x200?text=Loading..."
        />
        {recipe.difficulty && (
          <div className={styles.difficultyBadge}>
            <Badge variant={
              recipe.difficulty === 'Easy' ? 'success' :
              recipe.difficulty === 'Medium' ? 'warning' : 'danger'
            }>
              {recipe.difficulty}
            </Badge>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{recipe.name}</h3>

        <div className={styles.metadata}>
          {recipe.rating && (
            <div className={styles.rating}>
              {renderStars(recipe.rating)}
              <span className={styles.ratingValue}>{recipe.rating}</span>
            </div>
          )}

          {recipe.cookTimeMinutes && (
            <div className={styles.cookTime}>
              <span className={styles.icon}>⏱️</span>
              {formatCookTime(recipe.cookTimeMinutes)}
            </div>
          )}

          {recipe.cuisine && (
            <div className={styles.cuisine}>
              <span className={styles.icon}>🍽️</span>
              {recipe.cuisine}
            </div>
          )}

          {recipe.servings && (
            <div className={styles.servings}>
              <span className={styles.icon}>👥</span>
              {recipe.servings} servings
            </div>
          )}
        </div>

        {recipe.tags && recipe.tags.length > 0 && (
          <div className={styles.tags}>
            {recipe.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="primary" size="small">
                {tag}
              </Badge>
            ))}
            {recipe.tags.length > 3 && (
              <Badge variant="default" size="small">
                +{recipe.tags.length - 3}
              </Badge>
            )}
          </div>
        )}

        <Button
          variant="primary"
          fullWidth
          onClick={handleViewDetails}
          className={styles.viewButton}
        >
          View Recipe
        </Button>
      </div>
    </div>
  );
};

export default RecipeCard;

/**
 * LazyImage Atom Component
 * Image with lazy loading using Intersection Observer
 */

import React, { useState } from 'react';
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver';
import styles from './LazyImage.module.css';

const LazyImage = ({
  src,
  alt,
  placeholder = '/placeholder.png',
  className = '',
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [targetRef, isIntersecting] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '50px',
  });

  const shouldLoad = isIntersecting || isLoaded;

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const imageClasses = [
    styles.image,
    isLoaded ? styles.loaded : styles.loading,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={targetRef} className={styles.container}>
      <img
        src={shouldLoad ? src : placeholder}
        alt={alt}
        onLoad={handleLoad}
        className={imageClasses}
        loading="lazy"
        {...props}
      />
      {!isLoaded && shouldLoad && (
        <div className={styles.skeleton}></div>
      )}
    </div>
  );
};

export default LazyImage;

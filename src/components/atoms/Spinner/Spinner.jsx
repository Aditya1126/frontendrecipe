/**
 * Spinner Atom Component
 * Loading indicator
 */

import React from 'react';
import styles from './Spinner.module.css';

const Spinner = ({ size = 'medium', className = '' }) => {
  const spinnerClasses = [
    styles.spinner,
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.container}>
      <div className={spinnerClasses}></div>
    </div>
  );
};

export default Spinner;

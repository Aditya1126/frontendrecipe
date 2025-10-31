/**
 * SortDropdown Molecule Component
 * Dropdown for sorting options
 */

import React from 'react';
import { SORT_OPTIONS } from '../../../utils/constants';
import styles from './SortDropdown.module.css';

const SortDropdown = ({ value, onChange, disabled = false }) => {
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <div className={styles.container}>
      <label htmlFor="sort-select" className={styles.label}>
        Sort by:
      </label>
      <select
        id="sort-select"
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className={styles.select}
      >
        <option value={SORT_OPTIONS.DEFAULT}>Default</option>
        <option value={SORT_OPTIONS.COOK_TIME_ASC}>⏱️ Cook Time (Low to High)</option>
        <option value={SORT_OPTIONS.COOK_TIME_DESC}>⏱️ Cook Time (High to Low)</option>
        <option value={SORT_OPTIONS.RATING_DESC}>⭐ Rating (High to Low)</option>
        <option value={SORT_OPTIONS.NAME_ASC}>🔤 Name (A-Z)</option>
      </select>
    </div>
  );
};

export default SortDropdown;

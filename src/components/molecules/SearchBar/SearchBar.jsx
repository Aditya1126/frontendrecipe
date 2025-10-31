/**
 * SearchBar Molecule Component
 * Google-like search bar with icon
 */

import React, { useState } from 'react';
import Input from '../../atoms/Input/Input';
import Button from '../../atoms/Button/Button';
import { MIN_SEARCH_LENGTH } from '../../../utils/constants';
import styles from './SearchBar.module.css';

const SearchBar = ({ onSearch, isLoading, placeholder = 'Search for recipes...' }) => {
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (query.trim().length < MIN_SEARCH_LENGTH) {
      setError(`Please enter at least ${MIN_SEARCH_LENGTH} characters`);
      return;
    }
    
    setError('');
    onSearch(query.trim());
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
    if (error) setError('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.searchBar}>
      <div className={styles.searchContainer}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          className={styles.searchInput}
          disabled={isLoading}
        />
        <Button
          type="submit"
          variant="primary"
          disabled={query.trim().length < MIN_SEARCH_LENGTH || isLoading}
          loading={isLoading}
          className={styles.searchButton}
        >
          Search
        </Button>
      </div>
      {error && <span className={styles.error}>{error}</span>}
      {query.length > 0 && query.length < MIN_SEARCH_LENGTH && (
        <span className={styles.hint}>
          Type {MIN_SEARCH_LENGTH - query.length} more character(s) to search
        </span>
      )}
    </form>
  );
};

export default SearchBar;

/**
 * SearchSection Organism Component
 * Complete search section with search bar and filters
 */

import React from 'react';
import SearchBar from '../../molecules/SearchBar/SearchBar';
import SortDropdown from '../../molecules/SortDropdown/SortDropdown';
import FilterDropdown from '../../molecules/FilterDropdown/FilterDropdown';
import { useRecipes } from '../../../hooks/useRecipes';
import styles from './SearchSection.module.css';

const SearchSection = () => {
  const {
    searchRecipes,
    applySorting,
    applyTagFilter,
    isLoading,
    sortOption,
    selectedTags,
    availableTags,
    recipes,
    totalCount,
  } = useRecipes();

  const handleSearch = async (query) => {
    await searchRecipes(query);
  };

  const handleSortChange = (option) => {
    applySorting(option);
  };

  const handleFilterChange = (tags) => {
    applyTagFilter(tags);
  };

  return (
    <div className={styles.section}>
      <div className={styles.searchContainer}>
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
      </div>

      {recipes.length > 0 && (
        <>
          <div className={styles.resultsInfo}>
            <p className={styles.resultCount}>
              Found <strong>{totalCount}</strong> recipe{totalCount !== 1 ? 's' : ''}
              {recipes.length !== totalCount && (
                <span> (showing {recipes.length} after filters)</span>
              )}
            </p>
          </div>

          <div className={styles.controls}>
            <SortDropdown
              value={sortOption}
              onChange={handleSortChange}
              disabled={isLoading}
            />
            
            {availableTags.length > 0 && (
              <FilterDropdown
                tags={availableTags}
                selectedTags={selectedTags}
                onChange={handleFilterChange}
                disabled={isLoading}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default SearchSection;

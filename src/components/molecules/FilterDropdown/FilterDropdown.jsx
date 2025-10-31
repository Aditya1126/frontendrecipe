/**
 * FilterDropdown Molecule Component
 * Multi-select dropdown for tag filtering
 */

import React, { useState, useRef, useEffect } from 'react';
import Badge from '../../atoms/Badge/Badge';
import styles from './FilterDropdown.module.css';

const FilterDropdown = ({ tags, selectedTags, onChange, disabled = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleTagSelect = (tag) => {
    let newSelectedTags;

    if (tag === 'all') {
      newSelectedTags = ['all'];
    } else {
      if (selectedTags.includes('all')) {
        newSelectedTags = [tag];
      } else if (selectedTags.includes(tag)) {
        newSelectedTags = selectedTags.filter(t => t !== tag);
        if (newSelectedTags.length === 0) {
          newSelectedTags = ['all'];
        }
      } else {
        newSelectedTags = [...selectedTags, tag];
      }
    }

    onChange(newSelectedTags);
  };

  const displayText = selectedTags.includes('all')
    ? 'All Tags'
    : `${selectedTags.length} tag${selectedTags.length > 1 ? 's' : ''} selected`;

  return (
    <div className={styles.container} ref={dropdownRef}>
      <label className={styles.label}>Filter by:</label>
      
      <button
        type="button"
        className={styles.trigger}
        onClick={handleToggle}
        disabled={disabled}
      >
        <span>{displayText}</span>
        <span className={styles.arrow}>{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <div className={styles.option}>
            <label>
              <input
                type="checkbox"
                checked={selectedTags.includes('all')}
                onChange={() => handleTagSelect('all')}
              />
              <span>All Tags ({tags.length})</span>
            </label>
          </div>

          <div className={styles.divider}></div>

          {tags.map((tag) => (
            <div key={tag} className={styles.option}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedTags.includes(tag)}
                  onChange={() => handleTagSelect(tag)}
                  disabled={selectedTags.includes('all')}
                />
                <span>{tag}</span>
              </label>
            </div>
          ))}
        </div>
      )}

      {selectedTags.length > 0 && !selectedTags.includes('all') && (
        <div className={styles.selectedTags}>
          {selectedTags.map((tag) => (
            <Badge
              key={tag}
              variant="primary"
              size="small"
              removable
              onRemove={() => handleTagSelect(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;

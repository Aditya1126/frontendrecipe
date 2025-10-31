/**
 * Input Atom Component
 * Reusable input field with validation
 */

import React, { forwardRef } from 'react';
import styles from './Input.module.css';

const Input = forwardRef(({
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  disabled = false,
  error,
  label,
  required = false,
  className = '',
  ...props
}, ref) => {
  const inputClasses = [
    styles.input,
    error ? styles.error : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.inputContainer}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <input
        ref={ref}
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={inputClasses}
        {...props}
      />
      
      {error && (
        <span className={styles.errorMessage}>{error}</span>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;

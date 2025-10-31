/**
 * RegisterPage Component
 * User registration page
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register as registerService } from '../../../services/authService';
import Input from '../../atoms/Input/Input';
import Button from '../../atoms/Button/Button';
import {
  isValidUsername,
  isValidEmail,
  isValidPassword,
  isValidName,
} from '../../../utils/validators';
import styles from './RegisterPage.module.css';

const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear field error on change
    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }

    // Clear API error
    if (apiError) {
      setApiError('');
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.userName) {
      errors.userName = 'Username is required';
    } else if (!isValidUsername(formData.userName)) {
      errors.userName = 'Username must be at least 3 characters (alphanumeric and underscore only)';
    }

    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (!isValidPassword(formData.password)) {
      errors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.firstName) {
      errors.firstName = 'First name is required';
    } else if (!isValidName(formData.firstName)) {
      errors.firstName = 'Please enter a valid first name';
    }

    if (!formData.lastName) {
      errors.lastName = 'Last name is required';
    } else if (!isValidName(formData.lastName)) {
      errors.lastName = 'Please enter a valid last name';
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setApiError('');

    try {
      const { confirmPassword, ...registrationData } = formData;
      const response = await registerService(registrationData);

      if (response.success) {
        setSuccessMessage('Registration successful! Redirecting to login...');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setApiError(response.error || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setApiError('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.header}>
            <h1 className={styles.title}>
              <span className={styles.icon}>🍳</span>
              Create Account
            </h1>
            <p className={styles.subtitle}>Join us to explore amazing recipes</p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {apiError && (
              <div className={styles.errorBanner}>
                <span className={styles.errorIcon}>⚠️</span>
                {apiError}
              </div>
            )}

            {successMessage && (
              <div className={styles.successBanner}>
                <span className={styles.successIcon}>✓</span>
                {successMessage}
              </div>
            )}

            <div className={styles.row}>
              <Input
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="John"
                error={formErrors.firstName}
                required
                disabled={isSubmitting}
              />

              <Input
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Doe"
                error={formErrors.lastName}
                required
                disabled={isSubmitting}
              />
            </div>

            <Input
              label="Username"
              name="userName"
              value={formData.userName}
              onChange={handleChange}
              placeholder="john_doe"
              error={formErrors.userName}
              required
              disabled={isSubmitting}
            />

            <Input
              type="email"
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              error={formErrors.email}
              required
              disabled={isSubmitting}
            />

            <Input
              type="password"
              label="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password (min 6 characters)"
              error={formErrors.password}
              required
              disabled={isSubmitting}
            />

            <Input
              type="password"
              label="Confirm Password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter password"
              error={formErrors.confirmPassword}
              required
              disabled={isSubmitting}
            />

            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={isSubmitting}
              disabled={isSubmitting}
            >
              Create Account
            </Button>

            <div className={styles.footer}>
              <p>
                Already have an account?{' '}
                <Link to="/login" className={styles.link}>
                  Sign in here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

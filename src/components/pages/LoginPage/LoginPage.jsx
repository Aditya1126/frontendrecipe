/**
 * LoginPage Component
 * User authentication page
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import Input from '../../atoms/Input/Input';
import Button from '../../atoms/Button/Button';
import { isValidUsername, isValidPassword } from '../../../utils/validators';
import styles from './LoginPage.module.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, isLoading, error, clearError } = useAuth();

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home');
    }
  }, [isAuthenticated, navigate]);

  // Clear auth error when component unmounts
  useEffect(() => {
    return () => {
      clearError();
    };
  }, [clearError]);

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
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.username) {
      errors.username = 'Username is required';
    } else if (!isValidUsername(formData.username)) {
      errors.username = 'Username must be at least 3 characters (alphanumeric and underscore only)';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (!isValidPassword(formData.password)) {
      errors.password = 'Password must be at least 6 characters';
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

    try {
      const result = await login({
        username: formData.username,
        password: formData.password,
      });

      if (result.success) {
        navigate('/home');
      }
    } catch (err) {
      // Error handled by context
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
              Recipe Search
            </h1>
            <p className={styles.subtitle}>Sign in to discover amazing recipes</p>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {error && (
              <div className={styles.errorBanner}>
                <span className={styles.errorIcon}>⚠️</span>
                {error}
              </div>
            )}

            <Input
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              error={formErrors.username}
              required
              disabled={isSubmitting || isLoading}
            />

            <Input
              type="password"
              label="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              error={formErrors.password}
              required
              disabled={isSubmitting || isLoading}
            />

            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={isSubmitting || isLoading}
              disabled={isSubmitting || isLoading}
            >
              Sign In
            </Button>

            <div className={styles.footer}>
              <p>
                Don't have an account?{' '}
                <Link to="/register" className={styles.link}>
                  Register here
                </Link>
              </p>
            </div>
          </form>
        </div>

        <div className={styles.demoCredentials}>
          <p className={styles.demoTitle}>🔑 Demo Credentials:</p>
          <p className={styles.demoText}>Username: <strong>testuser</strong></p>
          <p className={styles.demoText}>Password: <strong>password123</strong></p>
          <p className={styles.demoNote}>
            (Register first if this account doesn't exist)
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

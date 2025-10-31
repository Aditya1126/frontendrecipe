/**
 * Header Organism Component
 * Main navigation header
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import Button from '../../atoms/Button/Button';
import styles from './Header.module.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleHome = () => {
    navigate('/home');
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo} onClick={handleHome}>
          <span className={styles.icon}>🍳</span>
          <span className={styles.title}>Recipe Search</span>
        </div>

        {user && (
          <div className={styles.userSection}>
            <span className={styles.username}>
              Welcome, <strong>{user.username}</strong>
            </span>
            <Button
              variant="outline"
              size="small"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

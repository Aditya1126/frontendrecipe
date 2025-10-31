/**
 * MainLayout Template
 * Main application layout with header
 */

import React from 'react';
import Header from '../../organisms/Header/Header';
import styles from './MainLayout.module.css';

const MainLayout = ({ children }) => {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;

/**
 * AppRoutes Component
 * Application routing configuration with lazy loading
 */

import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../components/templates/MainLayout/MainLayout';
import PrivateRoute from './PrivateRoute';
import HomePage from '../components/pages/HomePage/HomePage';
import LoginPage from '../components/pages/LoginPage/LoginPage';
import RegisterPage from '../components/pages/RegisterPage/RegisterPage';
import Spinner from '../components/atoms/Spinner/Spinner';

// Lazy load RecipeDetailPage for code splitting
const RecipeDetailPage = lazy(() => import('../components/pages/RecipeDetailPage/RecipeDetailPage'));

const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    minHeight: '100vh' 
  }}>
    <Spinner size="large" />
  </div>
);

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected Routes */}
      <Route
        path="/home"
        element={
          <PrivateRoute>
            <MainLayout>
              <HomePage />
            </MainLayout>
          </PrivateRoute>
        }
      />

      <Route
        path="/recipe/:id"
        element={
          <PrivateRoute>
            <MainLayout>
              <Suspense fallback={<LoadingFallback />}>
                <RecipeDetailPage />
              </Suspense>
            </MainLayout>
          </PrivateRoute>
        }
      />

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/home" replace />} />
      
      {/* 404 - Redirect to home */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
};

export default AppRoutes;

import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../../../context/AuthContext';
import Header from './Header';

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {component}
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('Header Component', () => {
  test('renders header title', () => {
    renderWithProviders(<Header />);
    expect(screen.getByText('Recipe Search')).toBeInTheDocument();
  });

  test('shows logout button when user is authenticated', () => {
    // Mock authenticated user
    localStorage.setItem('recipe_auth_token', 'test-token');
    localStorage.setItem('recipe_username', 'testuser');
    
    renderWithProviders(<Header />);
    expect(screen.getByText('Logout')).toBeInTheDocument();
    
    localStorage.clear();
  });
});

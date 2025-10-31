import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { RecipeProvider } from '../../../context/RecipeContext';
import HomePage from './HomePage';

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <RecipeProvider>
        {component}
      </RecipeProvider>
    </BrowserRouter>
  );
};

describe('HomePage Component', () => {
  test('renders hero section', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByText('Find Your Perfect Recipe')).toBeInTheDocument();
  });

  test('renders search section', () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByPlaceholderText(/search for recipes/i)).toBeInTheDocument();
  });
});

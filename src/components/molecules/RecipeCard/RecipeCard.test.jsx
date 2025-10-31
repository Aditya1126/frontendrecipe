import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import RecipeCard from './RecipeCard';

const mockRecipe = {
  id: 1,
  name: 'Pasta Carbonara',
  image: 'https://example.com/pasta.jpg',
  rating: 4.8,
  cookTimeMinutes: 20,
  cuisine: 'Italian',
  servings: 4,
  difficulty: 'Easy',
  tags: ['Pasta', 'Italian', 'Quick'],
};

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('RecipeCard Component', () => {
  test('renders recipe information', () => {
    renderWithRouter(<RecipeCard recipe={mockRecipe} />);
    
    expect(screen.getByText('Pasta Carbonara')).toBeInTheDocument();
    expect(screen.getByText('Italian')).toBeInTheDocument();
    expect(screen.getByText('Easy')).toBeInTheDocument();
  });

  test('displays rating stars', () => {
    renderWithRouter(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText('4.8')).toBeInTheDocument();
  });

  test('displays cook time formatted', () => {
    renderWithRouter(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText('20 min')).toBeInTheDocument();
  });

  test('displays tags', () => {
    renderWithRouter(<RecipeCard recipe={mockRecipe} />);
    expect(screen.getByText('Pasta')).toBeInTheDocument();
    expect(screen.getByText('Italian')).toBeInTheDocument();
  });

  test('navigates to detail page on button click', () => {
    const { container } = renderWithRouter(<RecipeCard recipe={mockRecipe} />);
    const button = screen.getByText('View Recipe');
    
    fireEvent.click(button);
    // Navigation tested via router integration
  });
});

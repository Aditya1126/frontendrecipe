import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import RecipeGrid from './RecipeGrid';

const mockRecipes = [
  {
    id: 1,
    name: 'Pasta Carbonara',
    image: 'test.jpg',
    rating: 4.8,
    cookTimeMinutes: 20,
    cuisine: 'Italian',
    servings: 4,
    difficulty: 'Easy',
    tags: ['Pasta'],
  },
  {
    id: 2,
    name: 'Chicken Tikka',
    image: 'test2.jpg',
    rating: 4.9,
    cookTimeMinutes: 70,
    cuisine: 'Indian',
    servings: 4,
    difficulty: 'Medium',
    tags: ['Chicken'],
  },
];

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('RecipeGrid Component', () => {
  test('renders loading state', () => {
    renderWithRouter(<RecipeGrid recipes={[]} isLoading={true} />);
    expect(screen.getByText(/searching for delicious recipes/i)).toBeInTheDocument();
  });

  test('renders error state', () => {
    renderWithRouter(<RecipeGrid recipes={[]} error="Test error" />);
    expect(screen.getByText(/Test error/i)).toBeInTheDocument();
  });

  test('renders empty state when no recipes', () => {
    renderWithRouter(<RecipeGrid recipes={[]} />);
    expect(screen.getByText(/No recipes found/i)).toBeInTheDocument();
  });

  test('renders recipe cards', () => {
    renderWithRouter(<RecipeGrid recipes={mockRecipes} />);
    expect(screen.getByText('Pasta Carbonara')).toBeInTheDocument();
    expect(screen.getByText('Chicken Tikka')).toBeInTheDocument();
  });
});

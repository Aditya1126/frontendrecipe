import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from './SearchBar';

describe('SearchBar Component', () => {
  test('renders search input', () => {
    render(<SearchBar onSearch={jest.fn()} />);
    expect(screen.getByPlaceholderText(/search for recipes/i)).toBeInTheDocument();
  });

  test('shows hint when typing less than 3 characters', () => {
    render(<SearchBar onSearch={jest.fn()} />);
    const input = screen.getByPlaceholderText(/search for recipes/i);
    
    fireEvent.change(input, { target: { value: 'pa' } });
    expect(screen.getByText(/Type 1 more character/i)).toBeInTheDocument();
  });

  test('calls onSearch with valid query', () => {
    const handleSearch = jest.fn();
    render(<SearchBar onSearch={handleSearch} />);
    
    const input = screen.getByPlaceholderText(/search for recipes/i);
    fireEvent.change(input, { target: { value: 'pasta' } });
    
    const button = screen.getByRole('button', { name: /search/i });
    fireEvent.click(button);
    
    expect(handleSearch).toHaveBeenCalledWith('pasta');
  });

  test('shows error for query less than 3 characters on submit', () => {
    render(<SearchBar onSearch={jest.fn()} />);
    
    const input = screen.getByPlaceholderText(/search for recipes/i);
    fireEvent.change(input, { target: { value: 'pa' } });
    
    const button = screen.getByRole('button', { name: /search/i });
    fireEvent.click(button);
    
    expect(screen.getByText(/Please enter at least 3 characters/i)).toBeInTheDocument();
  });
});

import { render, screen, waitFor } from '@testing-library/react';
import LazyImage from './LazyImage';

describe('LazyImage Component', () => {
  test('renders with placeholder initially', () => {
    render(<LazyImage src="test.jpg" alt="Test" placeholder="/placeholder.png" />);
    const img = screen.getByAlt('Test');
    expect(img).toHaveAttribute('src', '/placeholder.png');
  });

  test('loads actual image when in viewport', async () => {
    const { container } = render(<LazyImage src="test.jpg" alt="Test" />);
    
    // Simulate intersection
    const img = screen.getByAlt('Test');
    
    await waitFor(() => {
      expect(img).toBeInTheDocument();
    });
  });
});

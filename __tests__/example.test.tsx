/**
 * Example test file demonstrating test structure and coverage requirements
 * All tests should follow this pattern to maintain 80% coverage
 */

import { render, screen } from '@testing-library/react';
import Home from '@/app/page';

/**
 * Test suite for Home component - Domain Parking Page
 */
describe('Home Page', () => {
  /**
   * Test that the home page renders without crashing
   */
  it('should render the home page', () => {
    render(<Home />);
    expect(screen.getByText(/Welcome!/i)).toBeInTheDocument();
  });

  /**
   * Test that the page contains expected welcome message
   */
  it('should display the welcome heading', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', {
      name: /Welcome!/i,
    });
    expect(heading).toBeInTheDocument();
  });

  /**
   * Test that the page displays domain parking message
   */
  it('should display domain parking message', () => {
    render(<Home />);
    expect(screen.getByText(/This domain is parked/i)).toBeInTheDocument();
    expect(screen.getByText(/This is a place to park domains/i)).toBeInTheDocument();
  });

  /**
   * Test that the page displays additional information
   */
  it('should display additional parking information', () => {
    render(<Home />);
    expect(
      screen.getByText(/This domain is currently not in active use/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/This domain is part of a collection of parked domains/i)
    ).toBeInTheDocument();
  });

  /**
   * Test that footer is present
   */
  it('should display footer with copyright', () => {
    render(<Home />);
    expect(screen.getByText(/Domain Parking/i)).toBeInTheDocument();
    expect(screen.getByText(/All rights reserved/i)).toBeInTheDocument();
  });
});

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('Joni Osh №1 App', () => {
  it('renders English hero heading and switches to Russian', () => {
    render(<App />);

    // English heading in h1
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Joni Osh #1');

    // Menu labels visible in English
    expect(screen.getByText('Menu')).toBeInTheDocument();
    expect(screen.getByText('Locations')).toBeInTheDocument();

    // Switch to Russian
    fireEvent.click(screen.getByText('ru'));

    // Now h1 should be in Russian
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Джони Ош #1');

    // Menu labels should now be Russian
    expect(screen.getByText('Меню')).toBeInTheDocument();
    expect(screen.getByText('Филиалы')).toBeInTheDocument();
  });
});

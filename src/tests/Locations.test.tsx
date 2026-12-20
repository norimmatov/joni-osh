import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LanguageProvider } from '../i18n/LanguageContext';
import Locations from '../components/Locations';

describe('Locations', () => {
  it('renders all four branches with map, phone, and telegram links', () => {
    render(
      <LanguageProvider>
        <Locations />
      </LanguageProvider>,
    );

    expect(screen.getByText('Sokola 3')).toBeInTheDocument();
    expect(screen.getByText('Galaba 56')).toBeInTheDocument();
    expect(screen.getByText('Samarkand Branch 3')).toBeInTheDocument();
    expect(screen.getByText('Konigil')).toBeInTheDocument();

    // Map links present (one per branch)
    expect(screen.getAllByRole('link', { name: 'Open in map' })).toHaveLength(4);

    // tel: phone links present
    const telLinks = screen.getAllByRole('link');
    expect(
      telLinks.some((link) => link.getAttribute('href') === 'tel:+998 90 434 99 99'),
    ).toBe(true);

    // Telegram links present (Share icon renders label)
    expect(screen.getAllByText('Telegram').length).toBeGreaterThan(0);
  });
});

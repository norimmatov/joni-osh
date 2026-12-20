import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageProvider } from '../i18n/LanguageContext';
import Reviews from '../components/Reviews';

describe('Reviews', () => {
  it('renders all four verified reviews with stars', () => {
    render(
      <LanguageProvider>
        <Reviews />
      </LanguageProvider>,
    );

    expect(screen.getByText('Sergey AI')).toBeInTheDocument();
    expect(screen.getByText('Str Br')).toBeInTheDocument();
    expect(screen.getByText('Inna Li')).toBeInTheDocument();
    expect(screen.getByText('Дмитрий Колодаев')).toBeInTheDocument();
  });

  it('toggles between original and translation text', () => {
    render(
      <LanguageProvider>
        <Reviews />
      </LanguageProvider>,
    );

    // Default shows original language text
    expect(screen.getByText(/best I've had in months!/)).toBeInTheDocument();

    // Click toggle to show translation
    fireEvent.click(screen.getByText('Show translation'));

    // Now translation text should appear
    expect(screen.getByText(/Лучшее, что я ел месяцы!/)).toBeInTheDocument();

    // Click back to show original
    fireEvent.click(screen.getByText('Show original'));
    expect(screen.getByText(/best I've had in months!/)).toBeInTheDocument();
  });
});

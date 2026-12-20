import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LanguageProvider } from '../i18n/LanguageContext';
import { SignatureCombo } from '../components/SignatureCombo';

describe('SignatureCombo', () => {
  it('renders all combo items with their localized text', () => {
    render(
      <LanguageProvider>
        <SignatureCombo />
      </LanguageProvider>,
    );

    expect(screen.getByText('0.7 Plov portion')).toBeInTheDocument();
    expect(screen.getByText('Refreshing Lemon Tea')).toBeInTheDocument();
    expect(screen.getByText('Half Traditional Non (Bread)')).toBeInTheDocument();
    expect(screen.getByText('Fresh Carrot & Onion Salad')).toBeInTheDocument();
  });

  it('renders price and recommended callout', () => {
    render(
      <LanguageProvider>
        <SignatureCombo />
      </LanguageProvider>,
    );

    expect(screen.getAllByText(/≈ 98,000 UZS/).length).toBeGreaterThan(0);
    expect(screen.getByText('Recommended tourist combination')).toBeInTheDocument();
  });
});

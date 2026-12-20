import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LanguageProvider } from '../i18n/LanguageContext';
import Footer from '../components/Footer';

describe('Footer', () => {
  it('renders payment methods, delivery phone, and socials', () => {
    render(
      <LanguageProvider>
        <Footer />
      </LanguageProvider>,
    );

    expect(screen.getByText('Cash')).toBeInTheDocument();
    expect(screen.getByText('Card')).toBeInTheDocument();
    expect(screen.getByText('Transfer')).toBeInTheDocument();
    expect(screen.getAllByText('+998 90 434 99 99').length).toBeGreaterThan(0);
    expect(screen.getByText('@joni_osh001')).toBeInTheDocument();
    expect(screen.getByText('jonibekktl@mail.ru')).toBeInTheDocument();
  });

  it('contains tel: links for delivery and phone', () => {
    render(
      <LanguageProvider>
        <Footer />
      </LanguageProvider>,
    );

    const telLinks = screen.getAllByRole('link');
    expect(
      telLinks.some((link) => link.getAttribute('href') === 'tel:+998904349999'),
    ).toBe(true);
  });
});

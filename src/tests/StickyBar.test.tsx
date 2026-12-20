import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LanguageProvider } from '../i18n/LanguageContext';
import StickyBar from '../components/StickyBar';

describe('StickyBar', () => {
  it('renders Get Directions and Call Now actions on mobile', () => {
    render(
      <LanguageProvider>
        <StickyBar />
      </LanguageProvider>,
    );

    expect(screen.getByText('Get Directions')).toBeInTheDocument();
    expect(screen.getByText('Call Now')).toBeInTheDocument();
  });

  it('contains tel: link for Call Now', () => {
    render(
      <LanguageProvider>
        <StickyBar />
      </LanguageProvider>,
    );

    const callNow = screen.getByText('Call Now');
    const link = callNow.closest('a');
    expect(link).not.toBeNull();
    expect(link?.getAttribute('href')).toBe('tel:+998904349999');
  });
});

import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageProvider } from '../i18n/LanguageContext';
import Reviews from '../components/Reviews';
import { Navbar } from '../components/Navbar';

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

  it('toggles between original and translation text in English', () => {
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

  it('toggles between original and translation text in Russian', () => {
    render(
      <LanguageProvider>
        <Navbar />
        <Reviews />
      </LanguageProvider>,
    );

    // Switch to Russian locale
    fireEvent.click(screen.getByText('ru'));

    // Default shows original text (English original, per normalized translations)
    expect(screen.getByText(/best I've had in months!/)).toBeInTheDocument();

    // Click toggle to show translation
    fireEvent.click(screen.getByText('Показать перевод'));

    // Now translation text should appear (Russian text)
    expect(screen.getByText(/Лучшее, что я ел месяцы!/)).toBeInTheDocument();

    // Click back to show original
    fireEvent.click(screen.getByText('Показать оригинал'));
    expect(screen.getByText(/best I've had in months!/)).toBeInTheDocument();
  });

  it('toggles between original and translation text in Uzbek', () => {
    render(
      <LanguageProvider>
        <Navbar />
        <Reviews />
      </LanguageProvider>,
    );

    // Switch to Uzbek locale
    fireEvent.click(screen.getByText('uz'));

    // Default shows original text
    expect(screen.getByText(/best I've had in months!/)).toBeInTheDocument();

    // Click toggle to show translation
    fireEvent.click(screen.getByText('Tarjima ko\'rish'));

    // Now translation text should appear
    expect(screen.getByText(/Сергей AI Самаркандга keldi va pishlagan oshimizni istagan. Oxirgi oylarda eng yaxshisi!/)).toBeInTheDocument();

    // Click back to show original
    fireEvent.click(screen.getByText('Asosiy matn'));
    expect(screen.getByText(/best I've had in months!/)).toBeInTheDocument();
  });
});

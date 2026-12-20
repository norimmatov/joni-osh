import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n';

export const Navbar = (): JSX.Element => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="bg-[#06402B] text-[#FAF9F6] sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-full bg-[#E67E22] flex items-center justify-center font-bold text-white text-lg shadow-inner">
            JO
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight block">{t('hero.title')}</span>
            <span className="text-xs text-[#E67E22] italic">{t('hero.subtitle')}</span>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-6">
          <a href="#menu" className="hover:text-[#E67E22] transition-colors">{t('nav.menu')}</a>
          <a href="#locations" className="hover:text-[#E67E22] transition-colors">{t('nav.locations')}</a>
          <a href="#reviews" className="hover:text-[#E67E22] transition-colors">{t('nav.reviews')}</a>
        </div>

        <div className="flex items-center space-x-2 bg-[#0A5C36] px-3 py-1.5 rounded-lg border border-[#06402B]">
          {(['en', 'ru', 'uz'] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-2 py-1 text-xs font-semibold rounded uppercase transition-colors ${
                language === lang ? 'bg-[#E67E22] text-white shadow' : 'text-gray-300 hover:text-white'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

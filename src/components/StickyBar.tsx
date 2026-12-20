import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { MapPin, Phone } from 'lucide-react';

const StickyBar = (): JSX.Element => {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#06402B] text-[#FAF9F6] sm:hidden">
      <div className="flex items-center justify-between px-4 py-3 border-t border-[#0A5C36]">
        <a
          href="https://www.google.com/maps/search/?api=1&query=Sokola+3+Samarkand"
          className="flex items-center space-x-2 bg-[#0A5C36] px-4 py-2.5 rounded-2xl text-center text-sm font-bold"
        >
          <MapPin className="w-4 h-4 shrink-0" />
          {t('sticky.getDirections')}
        </a>
        <a
          href="tel:+998904349999"
          className="flex items-center space-x-2 bg-[#E67E22] px-4 py-2.5 rounded-2xl text-center text-sm font-bold"
        >
          <Phone className="w-4 h-4 shrink-0" />
          {t('sticky.callNow')}
        </a>
      </div>
    </div>
  );
};

export default StickyBar;
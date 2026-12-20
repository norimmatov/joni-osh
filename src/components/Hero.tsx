import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Clock, ShieldCheck, MapPin, Phone } from 'lucide-react';

export const Hero = (): JSX.Element => {
  const { t } = useLanguage();

  return (
    <section className="bg-gradient-to-b from-[#06402B] to-[#0A5C36] text-[#FAF9F6] py-16 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <span className="inline-block bg-[#E67E22] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider shadow">
          {t('hero.subtitle')}
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          {t('hero.title')}
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          {t('hero.description')}
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-sm font-medium pt-2">
          <div className="flex items-center space-x-2 bg-[#0A5C36] border border-[#06402B] px-4 py-2 rounded-lg shadow-sm">
            <Clock className="w-5 h-5 text-[#E67E22]" />
            <span>{t('hero.hours')}</span>
          </div>
          <div className="flex items-center space-x-2 bg-[#0A5C36] border border-[#06402B] px-4 py-2 rounded-lg shadow-sm">
            <ShieldCheck className="w-5 h-5 text-[#E67E22]" />
            <span>{t('hero.halal')}</span>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#locations"
            className="bg-[#E67E22] hover:bg-amber-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition-transform transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
          >
            <MapPin className="w-5 h-5" />
            <span>{t('common.getDirections')}</span>
          </a>
          <a
            href="tel:+998904349999"
            className="bg-transparent border-2 border-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#06402B] text-white font-bold px-8 py-3.5 rounded-xl transition-all flex items-center justify-center space-x-2"
          >
            <Phone className="w-5 h-5" />
            <span>{t('common.callNow')}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Instagram, Mail, Phone } from 'lucide-react';

const Footer = (): JSX.Element => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#06402B] text-[#FAF9F6] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold">{t('footer.title')}</h3>
            <div className="flex items-center space-x-2 mt-3">
              <Instagram className="w-5 h-5 text-[#E67E22]" />
              <a href="https://instagram.com/joni_osh001" className="text-sm">
                @joni_osh001
              </a>
            </div>
            <div className="flex items-center space-x-2 mt-3">
              <Mail className="w-5 h-5 text-[#E67E22]" />
              <a href="mailto:jonibekktl@mail.ru" className="text-sm">
                jonibekktl@mail.ru
              </a>
            </div>
            <div className="flex items-center space-x-2 mt-3">
              <Phone className="w-5 h-5 text-[#E67E22]" />
              <a href="tel:+998904349999" className="text-sm">
                +998 90 434 99 99
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">{t('footer.payment')}</h4>
            <div className="flex gap-4">
              <span className="border border-[#0A5C36] rounded px-3 py-1 text-sm">
                {t('footer.cash')}
              </span>
              <span className="border border-[#0A5C36] rounded px-3 py-1 text-sm">
                {t('footer.card')}
              </span>
              <span className="border border-[#0A5C36] rounded px-3 py-1 text-sm">
                {t('footer.transfer')}
              </span>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">{t('footer.delivery')}</h4>
            <a href="tel:+998904349999" className="text-sm block">
              {t('common.callNow')}
            </a>
          </div>
          <div>
            <h4 className="font-bold mb-4">{t('locations.title')}</h4>
            <div className="mt-4">
              <a href="tel:+998904349999" className="text-sm block">
                +998 90 434 99 99
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-[#0A5C36] pt-6 text-center text-xs">
          © 2026 Joni Osh №1 — Samarkand Plov Center since 2014. Mehr Muhabbat ila.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
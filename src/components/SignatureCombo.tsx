import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Utensils, CheckCircle } from 'lucide-react';

const comboItems = [
  { textKey: 'plov', valueKey: '0.7' },
  { textKey: 'tea', valueKey: 'Lemon Tea' },
  { textKey: 'non', valueKey: 'Half Traditional Non' },
  { textKey: 'salad', valueKey: 'Fresh Carrot & Onion Salad' },
];

export const SignatureCombo = (): JSX.Element => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-[#06402B] text-[#FAF9F6] px-4">
      <div className="max-w-4xl mx-auto bg-[#0A5C36] border border-[#06402B] p-8 md:p-12 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-[#E67E22] text-white font-bold px-6 py-2 rounded-bl-2xl shadow">
          {t('combo.price')}
        </div>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-[#E67E22] flex items-center justify-center text-white">
            <Utensils className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold">{t('combo.title')}</h2>
            <p className="text-sm text-amber-300">{t('combo.description')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          {comboItems.map((item, index) => (
            <div key={index} className="flex items-center space-x-3 bg-[#06402B] p-4 rounded-xl border border-emerald-800">
              <CheckCircle className="w-5 h-5 text-[#E67E22] shrink-0" />
              <span className="font-medium text-gray-100">
                {t(`combo.items.${item.textKey}`, { value: item.valueKey})}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-emerald-800/60 gap-4">
          <div className="text-center sm:text-left">
            <span className="text-xs text-gray-300 block">
              {t('combo.recommended')}
            </span>
            <span className="text-xl font-bold text-[#E67E22]">{t('combo.price')}</span>
          </div>
          <a
            href="tel:+998904349999"
            className="w-full sm:w-auto bg-[#E67E22] hover:bg-amber-600 text-white font-bold px-8 py-3 rounded-xl shadow-md transition-colors text-center"
          >
            {t('common.callNow')}
          </a>
        </div>
      </div>
    </section>
  );
};
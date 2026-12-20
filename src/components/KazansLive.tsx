import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Flame } from 'lucide-react';

const kazans = [
  { id: 1, nameKey: 'sofi', statusKey: 'freshHot' },
  { id: 2, nameKey: 'toy', statusKey: 'ready' },
  { id: 3, nameKey: 'dehkon', statusKey: 'simmering' },
  { id: 4, nameKey: 'buxorocha', statusKey: 'ready' },
  { id: 5, nameKey: 'aromatniy', statusKey: 'freshHot' },
  { id: 6, nameKey: 'zomin', statusKey: 'ready' },
];

export const KazansLive = (): JSX.Element => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-[#FAF9F6] text-[#06402B] px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-3 mb-12">
          <div className="flex justify-center items-center space-x-2 text-[#E67E22]">
            <Flame className="w-6 h-6 animate-pulse" />
            <span className="font-bold uppercase tracking-wider text-xs">
              {t('kazans.eyebrow')}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold">{t('kazans.title')}</h2>
          <p className="text-gray-600 max-w-xl mx-auto">{t('kazans.description')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kazans.map((kazan) => (
            <div
              key={kazan.id}
              className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 bg-[#06402B] text-white text-xs px-3 py-1 rounded-bl-xl font-bold">
                {t('kazans.label', { number: String(kazan.id) })}
              </div>
              <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-[#E67E22] mb-4 group-hover:bg-[#E67E22] group-hover:text-white transition-colors">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#06402B] mb-1">
                {t(`kazans.names.${kazan.nameKey}`)}
              </h3>
              <p className="text-xs text-emerald-700 font-semibold mb-3">
                ● {t(`kazans.status.${kazan.statusKey}`)}
              </p>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#E67E22] h-full rounded-full"
                  style={{ width: `${85 + (kazan.id * 2) % 15}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

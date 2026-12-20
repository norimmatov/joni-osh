import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { branches } from '../data/data';
import { MapPin, Phone, Share } from 'lucide-react';

const Locations = (): JSX.Element => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-[#FAF9F6] text-[#06402B] px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-6 mb-12">
          <div className="flex justify-center items-center space-x-2 text-[#E67E22]">
            <MapPin className="w-6 h-6" />
            <span className="font-bold uppercase tracking-wider text-xs">
              {t('locations.title')}
            </span>
          </div>
          <p className="text-gray-600 max-w-xl mx-auto">{t('locations.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {branches.map((branch) => (
            <div
              key={branch.id}
              className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 bg-[#06402B] text-white text-xs px-3 py-1 rounded-bl-xl font-bold">
                {t(branch.nameKey)}
              </div>
              <div className="flex items-center space-x-3 mb-2">
                <MapPin className="w-5 h-5 bg-[#06402B] text-white" />
                <a href={branch.mapLink} className="text-[#06402B] hover:underline transition-colors">
                  {t('locations.map')}
                </a>
              </div>
              <div className="flex items-center space-x-3 mb-2">
                <Phone className="w-5 h-5 text-[#E67E22]" />
                <a href={`tel:${branch.tel}`} className="text-[#06402B] hover:underline transition-colors">
                  {t('locations.phone')}
                </a>
              </div>
              <div className="flex items-center space-x-3 mb-2">
                <Share className="w-5 h-5 text-[#E67E22]" />
                <a href={branch.telegram} className="text-[#06402B] hover:underline transition-colors">
                  {t('locations.telegram')}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;
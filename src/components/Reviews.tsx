import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { reviews } from '../data/data';
import { Star } from 'lucide-react';

const Reviews = (): JSX.Element => {
  const { t } = useLanguage();
  const [showOriginal, setShowOriginal] = useState(true);

  return (
    <section className="py-16 bg-[#FAF9F6] text-[#06402B] px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-3 mb-12">
          <div className="flex justify-center items-center space-x-2 text-[#E67E22]">
            <Star className="w-6 h-6" />
            <span className="font-bold uppercase tracking-wider text-xs">
              {t('reviews.title')}
            </span>
          </div>
          <p className="text-gray-600 max-w-xl mx-auto">{t('reviews.subtitle')}</p>
        </div>

        <div className="flex justify-center mb-8">
          <button
            onClick={() => setShowOriginal(!showOriginal)}
            className="bg-[#06402B] text-[#FAF9F6] px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#0A5C36] transition-colors"
          >
            {showOriginal ? t('reviews.showTranslation') : t('reviews.showOriginal')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm"
            >
              <div className="flex items-center space-x-2 mb-3">
                <span className="text-[#E67E22]">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#06402B] mb-2">
                {t(review.nameKey)}
              </h3>
              <p className="text-gray-700">
                {showOriginal ? t(review.textKey) : t(review.translationKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
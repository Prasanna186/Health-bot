import React from 'react';
import { Utensils, Coffee, HeartPulse, Activity, Info } from 'lucide-react';
import { Language } from '../types';
import { getHealthTips, getTranslations } from '../constants';

interface InfoHubProps {
  language: Language;
}

const InfoHub: React.FC<InfoHubProps> = ({ language }) => {
  const tips = getHealthTips(language);
  const t = getTranslations(language).info;

  // Mapping icons to the topics order
  const icons = [Utensils, Coffee, HeartPulse, Activity];

  return (
    <div className="h-full overflow-y-auto p-4 pb-24 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-brand-100 rounded-xl text-brand-600">
          <Info size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t.title}</h1>
          <p className="text-xs text-gray-500">{t.subtitle}</p>
        </div>
      </div>
      
      <div className="grid gap-5">
        {tips.map((item, idx) => {
          const IconComponent = icons[idx % icons.length];
          return (
            <div key={idx} className={`p-6 rounded-3xl border ${item.color} ${item.textColor} shadow-sm hover:shadow-md transition-shadow`}>
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-lg">{item.title}</h3>
                <div className={`p-2 bg-white rounded-full ${item.iconColor} shadow-sm`}>
                  <IconComponent size={20} />
                </div>
              </div>
              <p className="opacity-90 text-sm leading-relaxed font-medium">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InfoHub;
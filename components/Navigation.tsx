import React from 'react';
import { AppView, Language } from '../types';
import { getTranslations } from '../constants';
import { 
  MessageCircle, 
  Activity, 
  BookOpen, 
  BarChart2
} from 'lucide-react';

interface NavigationProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  language: Language;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate, language }) => {
  
  const t = getTranslations(language).nav;

  const navItems = [
    { view: AppView.CHAT, label: t.chat, icon: MessageCircle },
    { view: AppView.RISK_ASSESSMENT, label: t.checkup, icon: Activity },
    { view: AppView.DASHBOARD, label: t.dashboard, icon: BarChart2 },
    { view: AppView.LEARN, label: t.learn, icon: BookOpen },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe z-50 shadow-lg">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => onNavigate(item.view)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
              currentView === item.view 
                ? 'text-brand-600 font-semibold' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <item.icon size={24} strokeWidth={currentView === item.view ? 2.5 : 2} />
            <span className="text-[10px] uppercase tracking-wider">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
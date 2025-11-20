
import React, { useState } from 'react';
import { Language, AppView } from './types';
import Navigation from './components/Navigation';
import ChatInterface from './components/ChatInterface';
import RiskAssessment from './components/RiskAssessment';
import Dashboard from './components/Dashboard';
import InfoHub from './components/InfoHub';
import Home from './components/Home';
import { getTranslations } from './constants';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [view, setView] = useState<AppView>(AppView.CHAT);
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);

  // If not logged in, show the Home/Login screen
  if (!isLoggedIn) {
    return (
      <Home 
        onLogin={() => setIsLoggedIn(true)} 
        language={language} 
        setLanguage={setLanguage} 
      />
    );
  }

  const renderView = () => {
    switch (view) {
      case AppView.CHAT:
        return <ChatInterface selectedLanguage={language} />;
      case AppView.RISK_ASSESSMENT:
        return <RiskAssessment language={language} />;
      case AppView.DASHBOARD:
        return <Dashboard language={language} />;
      case AppView.LEARN:
        return <InfoHub language={language} />;
      default:
        return <ChatInterface selectedLanguage={language} />;
    }
  };

  const t = getTranslations(language);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-gray-50 font-sans text-gray-900">
      {/* Top Bar */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm z-50 px-4 py-3 flex justify-between items-center border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center text-white font-bold shadow-brand-500/20 shadow-lg">
            <span className="text-lg">K</span>
          </div>
          <div className="flex flex-col">
            <h1 className="font-bold text-gray-900 leading-none text-lg tracking-tight">Kairaba</h1>
            <p className="text-[10px] text-brand-600 font-semibold uppercase tracking-wider mt-0.5">{t.header.subtitle}</p>
          </div>
        </div>
        
        <div className="relative max-w-[50%]">
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="appearance-none bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-700 py-2 pl-4 pr-8 rounded-full border-none focus:ring-2 focus:ring-brand-500 outline-none transition-colors cursor-pointer w-full text-ellipsis"
          >
            {Object.values(Language).map((lang) => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
            <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden relative">
        {renderView()}
      </main>

      {/* Bottom Navigation */}
      <Navigation currentView={view} onNavigate={setView} language={language} />
    </div>
  );
};

export default App;

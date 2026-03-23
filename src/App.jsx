import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home as HomeIcon, Leaf, MessageSquare, Sprout, Bell } from 'lucide-react';
import { t, getLang, setLang, languages } from './services/i18n';
import HomeScreen from './pages/Home';
import Diagnose from './pages/Diagnose';
import AgroXChat from './pages/AgroXChat';
import MyCrops from './pages/MyCrops';
import Alerts from './pages/Alerts';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import './index.css';

const tabs = [
  { id: 'home', icon: HomeIcon, labelKey: 'home' },
  { id: 'diagnose', icon: Leaf, labelKey: 'diagnose' },
  { id: 'agrox', icon: MessageSquare, labelKey: 'agrox' },
  { id: 'crops', icon: Sprout, labelKey: 'crops' },
  { id: 'alerts', icon: Bell, labelKey: 'alerts' },
];

function MainApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [lang, setCurrentLang] = useState(getLang());

  const changeLang = (code) => {
    setLang(code);
    setCurrentLang(code);
  };

  const navigateTo = (tabId) => setActiveTab(tabId);

  const renderScreen = () => {
    switch (activeTab) {
      case 'home': return <HomeScreen onNavigate={navigateTo} lang={lang} />;
      case 'diagnose': return <Diagnose lang={lang} />;
      case 'agrox': return <AgroXChat lang={lang} />;
      case 'crops': return <MyCrops lang={lang} />;
      case 'alerts': return <Alerts lang={lang} />;
      default: return <HomeScreen onNavigate={navigateTo} lang={lang} />;
    }
  };

  return (
    <div className="app-shell">
      {/* Top Bar */}
      <div className="top-bar">
        <h1 className="top-bar-title">{activeTab === 'home' ? 'AgriVision Pro' : t(activeTab === 'diagnose' ? 'diagnose' : activeTab === 'agrox' ? 'agrox' : activeTab === 'crops' ? 'my_crops' : 'alerts')}</h1>
        <div className="top-bar-right">
          <div className="lang-toggle">
            {languages.map(l => (
              <button
                key={l.code}
                className={`lang-btn ${lang === l.code ? 'active' : ''}`}
                onClick={() => changeLang(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Screen Content */}
      {renderScreen()}

      {/* Tab Bar */}
      <div className="tab-bar">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon"><Icon size={22} /></span>
              <span>{t(tab.labelKey)}</span>
              {tab.id === 'alerts' && <span className="tab-badge" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/home" element={<MainApp />} />
      </Routes>
    </BrowserRouter>
  );
}

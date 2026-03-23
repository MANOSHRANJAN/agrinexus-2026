import { useState } from 'react';
import { t, getLang, setLang, languages } from '../services/i18n';
import { getProfile } from '../services/farmerProfile';
import { Mic } from 'lucide-react';

const zones = [
    { id: 'crop_doctor', icon: '🩺', key: 'crop_doctor' },
    { id: 'agrox', icon: '🧪', key: 'agrox' },
    { id: 'mandi', icon: '📊', key: 'mandi' },
    { id: 'ai_chat', icon: '🤖', key: 'ai_chat' },
    { id: 'marketplace', icon: '🛒', key: 'marketplace' },
    { id: 'expert', icon: '👨‍🌾', key: 'expert' },
];

export default function GravityWheel({ onNavigate }) {
    const [lang, setCurrentLang] = useState(getLang());
    const profile = getProfile();

    const changeLang = (code) => {
        setLang(code);
        setCurrentLang(code);
    };

    const greetName = profile.name || 'Farmer';

    return (
        <div className="gw-home">
            {/* Top Bar */}
            <div className="gw-topbar">
                <div className="gw-greeting">
                    👋 <strong>{greetName}</strong>
                </div>
                <div className="gw-lang-toggle">
                    {languages.map(l => (
                        <button
                            key={l.code}
                            className={`gw-lang-btn ${lang === l.code ? 'active' : ''}`}
                            onClick={() => changeLang(l.code)}
                        >
                            {l.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Center AI Avatar */}
            <div className="gw-center">
                <div className="gw-avatar-ring">
                    <span className="gw-avatar">🌾</span>
                </div>
                <h1 className="gradient-text" style={{ fontSize: 24, fontWeight: 800 }}>
                    {t('agri_nexus')}
                </h1>
                <p className="gw-tagline">{t('tap_to_speak')}</p>
            </div>

            {/* Gravity Grid */}
            <div className="gw-grid">
                {zones.map(z => (
                    <button
                        key={z.id}
                        className="gw-zone"
                        onClick={() => onNavigate(z.id)}
                    >
                        <span className="gw-zone-icon">{z.icon}</span>
                        <span className="gw-zone-label">{t(z.key)}</span>
                    </button>
                ))}
            </div>

            {/* Mic Row */}
            <div className="gw-mic-row">
                <span className="gw-mic-label">{t('tap_to_speak')}</span>
                <button className="gw-mic-btn" onClick={() => onNavigate('ai_chat')}>
                    <Mic size={26} />
                </button>
                <span className="gw-mic-label">{t('tap_to_speak')}</span>
            </div>
        </div>
    );
}

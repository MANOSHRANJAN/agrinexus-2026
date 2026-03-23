import { useState } from 'react';
import { ArrowLeft, TrendingUp, TrendingDown, Minus, MapPin, Star } from 'lucide-react';
import { t } from '../services/i18n';
import { getProfile } from '../services/farmerProfile';
import { commodities, mandis, getBestMandi } from '../data/mandiData';

export default function MandiScreen({ onClose, onNavigate, closing }) {
    const profile = getProfile();
    const cropId = (profile.crops || ['paddy'])[0];

    // Map farmer crop to commodity
    const cropToComm = { paddy: 'paddy', wheat: 'wheat', mustard: 'mustard', potato: 'potato', tea: 'tea', jute: 'jute', sugarcane: 'sugarcane', maize: 'maize' };
    const commId = cropToComm[cropId] || 'paddy';

    const [selectedComm, setSelectedComm] = useState(commId);
    const commodity = commodities.find(c => c.id === selectedComm);
    const best = getBestMandi(selectedComm);

    // Get 2 alternative mandis
    const allMandis = mandis.filter(m => commodity?.prices[m.id]);
    const bestId = best?.mandi?.id;
    const alternatives = allMandis.filter(m => m.id !== bestId).slice(0, 2);
    const altPrices = alternatives.map(m => ({ mandi: m, ...commodity?.prices[m.id] }));

    const TrendIcon = ({ trend }) => {
        if (trend === 'up') return <TrendingUp size={16} color="#22c55e" />;
        if (trend === 'down') return <TrendingDown size={16} color="#ef4444" />;
        return <Minus size={16} color="var(--text-muted)" />;
    };

    return (
        <div className={`overlay-screen ${closing ? 'closing' : ''}`}>
            {/* Top */}
            <div className="overlay-topbar">
                <button className="overlay-back" onClick={onClose}>
                    <ArrowLeft size={20} /> {t('back')}
                </button>
                <span className="overlay-title">{t('mandi')}</span>
                <div style={{ width: 20 }} />
            </div>

            <div className="overlay-body" style={{ gap: 12 }}>
                {/* Crop selector chips */}
                <div className="chip-row">
                    {commodities.map(c => (
                        <button
                            key={c.id}
                            className={`chip-ag ${selectedComm === c.id ? 'active' : ''}`}
                            onClick={() => setSelectedComm(c.id)}
                        >
                            {c.icon} {c.name}
                        </button>
                    ))}
                </div>

                {/* Best Mandi - Primary */}
                {best && (
                    <div className="mandi-best" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <Star size={18} color="#f59e0b" fill="#f59e0b" />
                            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>{t('best_price')}</span>
                        </div>
                        <h2 style={{ fontSize: 20, fontWeight: 700 }}>{commodity?.icon} {commodity?.name}</h2>
                        <p className="m-price">₹{best.current}</p>
                        <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{t('per_quintal')}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                            <MapPin size={14} color="var(--text-muted)" />
                            <span style={{ fontSize: 14, fontWeight: 600 }}>{best.mandi.name}</span>
                            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>• {best.mandi.state}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                            <TrendIcon trend={best.trend} />
                            <span style={{
                                fontSize: 13, fontWeight: 600,
                                color: best.change >= 0 ? '#22c55e' : '#ef4444'
                            }}>
                                {best.change >= 0 ? '+' : ''}{best.change}% {t('today')}
                            </span>
                        </div>
                        {commodity?.msp && (
                            <span className={`badge-ag ${best.current >= commodity.msp ? 'green' : 'red'}`} style={{ marginTop: 4 }}>
                                MSP ₹{commodity.msp} • {best.current >= commodity.msp ? '✓ Above' : '⚠ Below'}
                            </span>
                        )}
                    </div>
                )}

                {/* Alternatives */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        {t('alternative')}
                    </p>
                    {altPrices.map((alt, i) => (
                        <div key={i} className="mandi-alt">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <MapPin size={14} color="var(--text-muted)" />
                                <div>
                                    <p style={{ fontSize: 14, fontWeight: 600 }}>{alt.mandi.name}</p>
                                    <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{alt.mandi.state} • {alt.mandi.distance}km</p>
                                </div>
                            </div>
                            <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: 6 }}>
                                <TrendIcon trend={alt.trend} />
                                <span className="m-price">₹{alt.current}</span>
                            </div>
                        </div>
                    ))}
                    {altPrices.length === 0 && (
                        <p style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center', padding: 16 }}>
                            No alternative mandis
                        </p>
                    )}
                </div>
            </div>

            <div className="overlay-footer" />
        </div>
    );
}

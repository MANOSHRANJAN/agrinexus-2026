import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { t } from '../services/i18n';
import { getProfile } from '../services/farmerProfile';
import { crops, soilTypes, getRecommendation, estimateCost, nutrientDeficiencies } from '../data/agroData';

const nutrientIcons = { nitrogen: '🟢', phosphorus: '🔵', potassium: '🟠', micro: '🟣' };

export default function AgroXScreen({ onClose, onNavigate, closing }) {
    const profile = getProfile();
    const [detail, setDetail] = useState(null);

    const cropId = (profile.crops || ['paddy'])[0];
    const soilId = profile.soilType || 'loamy';
    const cropName = crops.find(c => c.id === cropId)?.name || 'Paddy';
    const soilName = soilTypes.find(s => s.id === soilId)?.name || 'Loamy';

    const schedule = getRecommendation(cropId, soilId);
    const cost = schedule ? estimateCost(schedule) : 2400;

    const nutrients = [
        { key: 'nitrogen', name: t('nitrogen'), icon: nutrientIcons.nitrogen, value: schedule?.nitrogen || '120', unit: 'kg/ha', color: '#22c55e' },
        { key: 'phosphorus', name: t('phosphorus'), icon: nutrientIcons.phosphorus, value: schedule?.phosphorus || '60', unit: 'kg/ha', color: '#3b82f6' },
        { key: 'potassium', name: t('potassium'), icon: nutrientIcons.potassium, value: schedule?.potassium || '40', unit: 'kg/ha', color: '#f59e0b' },
        { key: 'micro', name: t('micro_nutrients'), icon: nutrientIcons.micro, value: 'Zn, B, Fe', unit: 'trace', color: '#8b5cf6' },
    ];

    const deficiency = nutrientDeficiencies.find(d => d.nutrient === detail);

    return (
        <div className={`overlay-screen ${closing ? 'closing' : ''}`}>
            {/* Top */}
            <div className="overlay-topbar">
                <button className="overlay-back" onClick={onClose}>
                    <ArrowLeft size={20} /> {t('back')}
                </button>
                <span className="overlay-title">{t('agrox')}</span>
                <div style={{ width: 20 }} />
            </div>

            <div className="overlay-body" style={{ gap: 12 }}>
                {/* Auto-detected crop & soil */}
                <div style={{ display: 'flex', gap: 10 }}>
                    <div className="card-ag" style={{ flex: 1, padding: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontSize: 28 }}>🌾</span>
                        <div>
                            <p style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>{t('your_crop')}</p>
                            <p style={{ fontSize: 15, fontWeight: 700 }}>{cropName}</p>
                        </div>
                    </div>
                    <div className="card-ag" style={{ flex: 1, padding: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontSize: 28 }}>🟤</span>
                        <div>
                            <p style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>{t('your_soil')}</p>
                            <p style={{ fontSize: 15, fontWeight: 700 }}>{soilName}</p>
                        </div>
                    </div>
                </div>

                {/* 2×2 Nutrient Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, flex: 1 }}>
                    {nutrients.map(n => (
                        <button key={n.key} className="nutrient-card" onClick={() => setDetail(n.key)} style={{ borderColor: detail === n.key ? n.color : undefined }}>
                            <span className="n-icon">{n.icon}</span>
                            <span className="n-name">{n.name}</span>
                            <span className="n-value" style={{ color: n.color }}>{n.value}</span>
                            <span className="n-unit">{n.unit}</span>
                        </button>
                    ))}
                </div>

                {/* Schedule summary */}
                {schedule && (
                    <div className="card-ag" style={{ padding: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: 13, fontWeight: 600 }}>Estimated Cost</span>
                            <span style={{ fontSize: 18, fontWeight: 800, fontFamily: 'Outfit', color: 'var(--primary)' }}>
                                ₹{cost.toLocaleString()}/acre
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {/* Buy CTA */}
            <div className="overlay-footer">
                <button className="btn-ag" onClick={() => onNavigate('marketplace')}>
                    🛒 {t('buy_fertilizer')}
                </button>
            </div>

            {/* Nutrient Detail Overlay */}
            {detail && deficiency && (
                <div className="result-overlay">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <h3 style={{ fontSize: 16, fontWeight: 700 }}>{deficiency.nutrient} Deficiency</h3>
                        <button style={{ background: 'none', color: 'var(--text-muted)', fontSize: 20 }} onClick={() => setDetail(null)}>✕</button>
                    </div>
                    <div style={{ marginBottom: 12 }}>
                        <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Symptoms</p>
                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{deficiency.symptoms}</p>
                    </div>
                    <div style={{ marginBottom: 16 }}>
                        <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Solution</p>
                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{deficiency.solution}</p>
                    </div>
                    <button className="btn-ag" onClick={() => { setDetail(null); onNavigate('marketplace'); }}>
                        {t('buy_fertilizer')}
                    </button>
                </div>
            )}
        </div>
    );
}

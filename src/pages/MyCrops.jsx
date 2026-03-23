import { t, getLang } from '../services/i18n';
import { userCrops, weatherData, diagnosisData } from '../data/appData';
import { ChevronRight } from 'lucide-react';

export default function MyCrops({ lang }) {
    const l = getLang();

    return (
        <div className="screen">
            <div className="screen-pad fade-in">
                {/* Crop List */}
                {userCrops.map(crop => (
                    <div key={crop.id} className="card" style={{ marginBottom: 12, padding: 0, overflow: 'hidden' }}>
                        {/* Crop Header */}
                        <div style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
                            <div className="crop-icon-wrap" style={{ width: 52, height: 52, fontSize: 28 }}>
                                {crop.icon}
                            </div>
                            <div style={{ flex: 1 }}>
                                <p style={{ fontSize: 18, fontWeight: 700 }}>{crop.name[l] || crop.name.en}</p>
                                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
                                    {crop.area} • {t('status')}: <span className={`badge badge-${crop.status === 'healthy' ? 'low' : 'medium'}`} style={{ verticalAlign: 'middle' }}>
                                        {crop.status === 'healthy' ? t('healthy') : t('monitor')}
                                    </span>
                                </p>
                            </div>
                            <ChevronRight size={18} color="var(--text-caption)" />
                        </div>

                        {/* Stats row */}
                        <div style={{ display: 'flex', borderTop: '1px solid var(--divider)' }}>
                            <div style={{ flex: 1, padding: '12px 16px', textAlign: 'center', borderRight: '1px solid var(--divider)' }}>
                                <p style={{ fontSize: 16, fontWeight: 700, fontFamily: 'Outfit', color: crop.status === 'healthy' ? 'var(--severity-low)' : 'var(--severity-medium)' }}>
                                    {crop.status === 'healthy' ? '✓' : '⚠'}
                                </p>
                                <p style={{ fontSize: 11, color: 'var(--text-caption)', marginTop: 2 }}>{t('status')}</p>
                            </div>
                            <div style={{ flex: 1, padding: '12px 16px', textAlign: 'center', borderRight: '1px solid var(--divider)' }}>
                                <p style={{ fontSize: 16, fontWeight: 700, fontFamily: 'Outfit' }}>{crop.area.split(' ')[0]}</p>
                                <p style={{ fontSize: 11, color: 'var(--text-caption)', marginTop: 2 }}>{t('acres')}</p>
                            </div>
                            <div style={{ flex: 1, padding: '12px 16px', textAlign: 'center' }}>
                                <p style={{ fontSize: 16, fontWeight: 700, fontFamily: 'Outfit', color: 'var(--blue)' }}>
                                    {weatherData.disease_risk === 'high_fungal' && crop.id === 'rice' ? t('high') : t('low')}
                                </p>
                                <p style={{ fontSize: 11, color: 'var(--text-caption)', marginTop: 2 }}>Risk</p>
                            </div>
                        </div>

                        {/* Quick advisory for rice */}
                        {crop.id === 'rice' && (
                            <div style={{ padding: '12px 16px', borderTop: '1px solid var(--divider)', background: 'rgba(255,159,10,0.04)' }}>
                                <p style={{ fontSize: 13, color: 'var(--severity-medium)', fontWeight: 600 }}>
                                    ⚠ {weatherData.advisory[l] || weatherData.advisory.en}
                                </p>
                            </div>
                        )}
                    </div>
                ))}

                {/* Add Crop */}
                <button className="btn-secondary" style={{ marginTop: 8 }}>
                    ➕ Add Crop
                </button>

                {/* Recent Diagnosis */}
                <div className="section">
                    <h3 className="section-title">Recent Diagnosis</h3>
                    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,159,10,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
                            🦠
                        </div>
                        <div style={{ flex: 1 }}>
                            <p style={{ fontSize: 15, fontWeight: 600 }}>
                                {diagnosisData.disease.name[l] || diagnosisData.disease.name.en}
                            </p>
                            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                                {diagnosisData.crop.name[l] || diagnosisData.crop.name.en} • {Math.round(diagnosisData.disease.confidence * 100)}% {t('confidence')}
                            </p>
                        </div>
                        <span className="badge badge-medium">{t('medium')}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

import { t, getLang } from '../services/i18n';
import { alertsData, diagnosisData, weatherData, agroxSuggestions } from '../data/appData';

export default function Alerts({ lang }) {
    const l = getLang();

    const allAlerts = [
        ...alertsData,
        { id: 5, text: `${diagnosisData.disease.name[l] || diagnosisData.disease.name.en} detected on ${diagnosisData.crop.name[l] || diagnosisData.crop.name.en}`, severity: 'medium', time: 'Just now' },
    ];

    return (
        <div className="screen">
            <div className="screen-pad fade-in">
                {/* Weather Alert Banner */}
                <div className="card" style={{ display: 'flex', alignItems: 'flex-start', gap: 12, borderLeft: '4px solid var(--severity-high)', marginBottom: 16 }}>
                    <span style={{ fontSize: 24, flexShrink: 0 }}>🌧</span>
                    <div>
                        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--severity-high)', marginBottom: 4 }}>{t('weather_alert')}</p>
                        <p style={{ fontSize: 15, lineHeight: 1.5 }}>
                            {weatherData.advisory[l] || weatherData.advisory.en}
                        </p>
                        <p style={{ fontSize: 12, color: 'var(--text-caption)', marginTop: 6 }}>{t('today')}</p>
                    </div>
                </div>

                {/* Alert List */}
                <p className="section-label">{t('alerts')}</p>
                {allAlerts.map(a => (
                    <div key={a.id} className="alert-item">
                        <span className={`alert-dot ${a.severity}`} />
                        <div style={{ flex: 1 }}>
                            <p className="alert-text">{a.text}</p>
                            <p className="alert-caption">{a.time}</p>
                        </div>
                    </div>
                ))}

                {/* Quick Actions */}
                <div className="section">
                    <p className="section-label">Suggested Actions</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {agroxSuggestions.map((s, i) => (
                            <button key={i} className="card" style={{
                                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                                cursor: 'pointer', textAlign: 'left', width: '100%',
                            }}>
                                <span style={{
                                    width: 36, height: 36, borderRadius: 10,
                                    background: 'var(--primary-tint)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: 18, flexShrink: 0,
                                }}>
                                    {['⏰', '💰', '👁', '👨‍⚕️'][i]}
                                </span>
                                <span style={{ fontSize: 15, fontWeight: 500 }}>{s}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

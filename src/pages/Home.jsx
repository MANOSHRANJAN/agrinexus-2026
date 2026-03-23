import { t, getLang } from '../services/i18n';
import { getProfile } from '../services/farmerProfile';
import { weatherData, locationData, userCrops, alertsData } from '../data/appData';
import { Droplets, Wind, CloudRain, ChevronRight } from 'lucide-react';

export default function HomeScreen({ onNavigate, lang }) {
    const profile = getProfile();
    const name = profile.name || 'Farmer';
    const l = getLang();

    const hour = new Date().getHours();
    const greeting = hour < 12 ? t('good_morning') : hour < 17 ? t('good_afternoon') : t('good_evening');

    return (
        <div className="screen">
            <div className="screen-pad fade-in">
                {/* Greeting */}
                <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 4 }}>
                    {greeting} 👋
                </p>
                <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 20 }}>{name}</h2>

                {/* Weather Card */}
                <div className="weather-card" onClick={() => { }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <p style={{ fontSize: 13, opacity: 0.85 }}>📍 {locationData.city}</p>
                            <div className="weather-temp">{weatherData.current.temp_c}°C</div>
                            <p className="weather-condition">{weatherData.current.condition}</p>
                        </div>
                        <span style={{ fontSize: 48, lineHeight: 1 }}>{weatherData.current.icon}</span>
                    </div>
                    <div className="weather-stats">
                        <span className="weather-stat"><Droplets size={14} /> {weatherData.current.humidity}%</span>
                        <span className="weather-stat"><Wind size={14} /> {weatherData.current.wind_kph} km/h</span>
                        <span className="weather-stat"><CloudRain size={14} /> {Math.round(weatherData.current.rain_probability * 100)}%</span>
                    </div>
                </div>

                {/* 5-Day Forecast */}
                <div className="section">
                    <h3 className="section-title">{t('forecast')}</h3>
                    <div className="forecast-row">
                        {weatherData.forecast.map((d, i) => (
                            <div key={i} className="forecast-day">
                                <span className="f-day">{d.day}</span>
                                <span className="f-icon">{d.icon}</span>
                                <span className="f-temp">{d.temp}°</span>
                                <span className="f-rain">{Math.round(d.rain * 100)}%</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Advisory Card */}
                <div className="section">
                    <div className="card" style={{ display: 'flex', alignItems: 'flex-start', gap: 12, borderLeft: '4px solid var(--severity-medium)' }}>
                        <span style={{ fontSize: 24, flexShrink: 0 }}>⚠️</span>
                        <div>
                            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--severity-medium)', marginBottom: 4 }}>{t('crop_advisory')}</p>
                            <p style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--text-primary)' }}>
                                {weatherData.advisory[l] || weatherData.advisory.en}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Feature Grid */}
                <div className="section">
                    <h3 className="section-title">Quick Access</h3>
                    <div className="feature-grid">
                        <div className="feature-tile" onClick={() => onNavigate('mandi')}>
                            <div className="feature-tile-icon" style={{ background: 'rgba(80, 200, 120, 0.1)', color: 'var(--primary)' }}>📈</div>
                            <div>
                                <p className="feature-tile-label">Market Prices</p>
                                <p className="feature-tile-sub">Real-time Mandi</p>
                            </div>
                            <ChevronRight className="feature-tile-arrow" size={16} />
                        </div>
                        <div className="feature-tile" onClick={() => onNavigate('diagnose')}>
                            <div className="feature-tile-icon" style={{ background: 'rgba(0, 122, 255, 0.1)', color: 'var(--blue)' }}>🔬</div>
                            <div>
                                <p className="feature-tile-label">Crop Analysis</p>
                                <p className="feature-tile-sub">Pest & Disease</p>
                            </div>
                            <ChevronRight className="feature-tile-arrow" size={16} />
                        </div>
                        <div className="feature-tile" onClick={() => onNavigate('agrox')}>
                            <div className="feature-tile-icon" style={{ background: 'rgba(255, 149, 0, 0.1)', color: 'var(--orange)' }}>💬</div>
                            <div>
                                <p className="feature-tile-label">AI Agri Advisor</p>
                                <p className="feature-tile-sub">Smart Chat</p>
                            </div>
                            <ChevronRight className="feature-tile-arrow" size={16} />
                        </div>
                        <div className="feature-tile" onClick={() => onNavigate('schemes')}>
                            <div className="feature-tile-icon" style={{ background: 'rgba(88, 86, 214, 0.1)', color: 'var(--indigo)' }}>🏛️</div>
                            <div>
                                <p className="feature-tile-label">Govt Subsidies</p>
                                <p className="feature-tile-sub">Auto-fill Forms</p>
                            </div>
                            <ChevronRight className="feature-tile-arrow" size={16} />
                        </div>
                        <div className="feature-tile" style={{ gridColumn: 'span 2' }} onClick={() => onNavigate('soil')}>
                            <div className="feature-tile-icon" style={{ background: 'rgba(255, 45, 85, 0.1)', color: 'var(--pink)' }}>🌍</div>
                            <div>
                                <p className="feature-tile-label">Soil Digital Card</p>
                                <p className="feature-tile-sub">Health analysis & PDF Download</p>
                            </div>
                            <ChevronRight className="feature-tile-arrow" size={16} />
                        </div>
                    </div>
                </div>

                {/* Your Crops */}
                <div className="section">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <h3 className="section-title" style={{ marginBottom: 0 }}>{t('your_crops')}</h3>
                        <button style={{ background: 'none', color: 'var(--primary)', fontSize: 13, fontWeight: 600 }} onClick={() => onNavigate('crops')}>
                            View All
                        </button>
                    </div>
                    {userCrops.map(crop => (
                        <div key={crop.id} className="crop-card" onClick={() => onNavigate('crops')}>
                            <div className="crop-icon-wrap">
                                <span>{crop.icon}</span>
                            </div>
                            <div className="crop-info">
                                <p className="crop-name">{crop.name[l] || crop.name.en}</p>
                                <p className="crop-detail">{crop.area}</p>
                            </div>
                            <span className={`badge badge-${crop.status === 'healthy' ? 'low' : 'medium'}`}>
                                {crop.status === 'healthy' ? t('healthy') : t('monitor')}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Alert Preview */}
                <div className="section">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <h3 className="section-title" style={{ marginBottom: 0 }}>{t('alerts')}</h3>
                        <button style={{ background: 'none', color: 'var(--primary)', fontSize: 13, fontWeight: 600 }} onClick={() => onNavigate('alerts')}>
                            View All
                        </button>
                    </div>
                    {alertsData.slice(0, 2).map(a => (
                        <div key={a.id} className="alert-item">
                            <span className={`alert-dot ${a.severity}`} />
                            <div>
                                <p className="alert-text">{a.text}</p>
                                <p className="alert-caption">{a.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

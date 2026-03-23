import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cloud, Droplets, Wind, Sun, AlertTriangle, TrendingUp, Sprout, ShoppingBag, ArrowRight, Bell, Thermometer } from 'lucide-react';
import { getProfile } from '../services/farmerProfile';
import { getWeatherSync } from '../services/weatherService';

export default function Dashboard() {
    const [profile] = useState(getProfile());
    const weather = getWeatherSync();
    const navigate = useNavigate();

    const alerts = [
        { id: 1, type: 'warning', icon: <AlertTriangle size={16} />, title: 'Rain Alert', desc: 'Light to moderate rain expected tomorrow. Postpone spraying.', time: '2h ago' },
        { id: 2, type: 'success', icon: <TrendingUp size={16} />, title: 'Price Rise', desc: 'Paddy prices up 3.2% at Guwahati Mandi', time: '4h ago' },
        { id: 3, type: 'info', icon: <Sprout size={16} />, title: 'Crop Advisory', desc: 'Apply 2nd dose urea for paddy at tillering stage', time: '1d ago' },
    ];

    const quickStats = [
        { label: 'Farm Size', value: `${profile.farmSize || 2} ${profile.farmUnit || 'acres'}`, icon: '🌾' },
        { label: 'Active Crops', value: `${(profile.crops || ['paddy']).length}`, icon: '🌱' },
        { label: 'Soil Type', value: profile.soilType || 'Loamy', icon: '🌍' },
        { label: 'Season', value: 'Rabi', icon: '📅' },
    ];

    const quickActions = [
        { label: 'AI Chat', icon: '🤖', path: '/chat', color: '#22c55e' },
        { label: 'AgroX', icon: '🧪', path: '/agrox', color: '#3b82f6' },
        { label: 'Market', icon: '🛒', path: '/market', color: '#f59e0b' },
        { label: 'Mandi', icon: '📊', path: '/mandi', color: '#ef4444' },
        { label: 'Expert', icon: '👨‍🌾', path: '/experts', color: '#8b5cf6' },
        { label: 'Profile', icon: '👤', path: '/profile', color: '#06b6d4' },
    ];

    return (
        <div className="page-content page-enter" style={{ padding: '0 16px' }}>
            {/* Header */}
            <div style={styles.header}>
                <div>
                    <p style={styles.greeting}>Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'} 👋</p>
                    <h1 style={styles.name}>{profile.name || 'Farmer'}</h1>
                    <p style={styles.location}>📍 {profile.district || 'Kamrup Metro'}, {profile.state || 'Assam'}</p>
                </div>
                <button className="btn-icon" style={styles.bellBtn} onClick={() => { }}>
                    <Bell size={20} color="#f0fdf4" />
                    <span style={styles.bellDot} />
                </button>
            </div>

            {/* Weather Card */}
            <div className="card-glossy" style={styles.weatherCard}>
                <div style={styles.weatherTop}>
                    <div>
                        <span style={{ fontSize: 42 }}>{weather.current.icon}</span>
                        <p style={styles.weatherTemp}>{weather.current.temp}°C</p>
                        <p style={styles.weatherCond}>{weather.current.condition}</p>
                    </div>
                    <div style={styles.weatherStats}>
                        <div style={styles.weatherStat}><Droplets size={14} color="#3b82f6" /><span>{weather.current.humidity}%</span></div>
                        <div style={styles.weatherStat}><Wind size={14} color="#a7c4b5" /><span>{weather.current.wind} km/h</span></div>
                        <div style={styles.weatherStat}><Thermometer size={14} color="#ef4444" /><span>Feels {weather.current.feelsLike}°</span></div>
                    </div>
                </div>
                <div style={styles.forecastRow}>
                    {weather.forecast.slice(0, 5).map((d, i) => (
                        <div key={i} style={styles.forecastDay}>
                            <span style={{ fontSize: 10, color: '#a7c4b5' }}>{d.day}</span>
                            <span style={{ fontSize: 18 }}>{d.icon}</span>
                            <span style={{ fontSize: 11, fontWeight: 600 }}>{d.high}°</span>
                            <span style={{ fontSize: 10, color: '#6b8f7b' }}>{d.low}°</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Stats */}
            <div style={styles.statsGrid}>
                {quickStats.map((s, i) => (
                    <div key={i} className="card" style={styles.statCard}>
                        <span style={{ fontSize: 22 }}>{s.icon}</span>
                        <p style={styles.statValue}>{s.value}</p>
                        <p style={styles.statLabel}>{s.label}</p>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Quick Actions</h3>
                <div style={styles.actionsGrid}>
                    {quickActions.map(a => (
                        <button key={a.label} style={styles.actionBtn} onClick={() => navigate(a.path)}>
                            <div style={{ ...styles.actionIcon, background: `${a.color}15`, boxShadow: `0 0 20px ${a.color}10` }}>
                                <span style={{ fontSize: 24 }}>{a.icon}</span>
                            </div>
                            <span style={{ fontSize: 11, fontWeight: 500, color: '#a7c4b5' }}>{a.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Alerts */}
            <div style={styles.section}>
                <div className="section-header">
                    <h3 style={styles.sectionTitle}>Alerts & Advisory</h3>
                    <span className="see-all" style={{ fontSize: 13, color: '#22c55e', cursor: 'pointer' }}>View All</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {alerts.map(a => (
                        <div key={a.id} className="card" style={{ ...styles.alertCard, borderLeftColor: a.type === 'warning' ? '#f59e0b' : a.type === 'success' ? '#22c55e' : '#3b82f6' }}>
                            <div style={{ ...styles.alertIcon, color: a.type === 'warning' ? '#f59e0b' : a.type === 'success' ? '#22c55e' : '#3b82f6' }}>{a.icon}</div>
                            <div style={{ flex: 1 }}>
                                <p style={styles.alertTitle}>{a.title}</p>
                                <p style={styles.alertDesc}>{a.desc}</p>
                            </div>
                            <span style={styles.alertTime}>{a.time}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* AI CTA */}
            <div style={styles.aiCta} onClick={() => navigate('/chat')}>
                <div style={styles.aiCtaLeft}>
                    <span style={{ fontSize: 32 }}>🤖</span>
                    <div>
                        <p style={{ fontWeight: 700, fontSize: 15 }}>Ask AI Crop Doctor</p>
                        <p style={{ fontSize: 12, color: '#a7c4b5' }}>Diagnose, advise, buy – all in one chat</p>
                    </div>
                </div>
                <ArrowRight size={20} color="#22c55e" />
            </div>

            <div style={{ height: 20 }} />
        </div>
    );
}

const styles = {
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '20px 0 16px' },
    greeting: { fontSize: 13, color: '#a7c4b5', marginBottom: 4 },
    name: { fontSize: 24, fontFamily: 'Outfit', fontWeight: 800 },
    location: { fontSize: 12, color: '#6b8f7b', marginTop: 4 },
    bellBtn: { position: 'relative', background: 'rgba(34,197,94,0.1)', borderRadius: 12, width: 44, height: 44, border: '1px solid rgba(34,197,94,0.15)' },
    bellDot: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: '50%', background: '#ef4444', border: '2px solid #0a0f0d' },
    weatherCard: { padding: 20, marginBottom: 16 },
    weatherTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
    weatherTemp: { fontSize: 28, fontFamily: 'Outfit', fontWeight: 800, marginTop: 4 },
    weatherCond: { fontSize: 13, color: '#a7c4b5' },
    weatherStats: { display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' },
    weatherStat: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#a7c4b5' },
    forecastRow: { display: 'flex', justifyContent: 'space-between' },
    forecastDay: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 20 },
    statCard: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: 14, textAlign: 'center' },
    statValue: { fontSize: 16, fontWeight: 700, fontFamily: 'Outfit', textTransform: 'capitalize' },
    statLabel: { fontSize: 11, color: '#6b8f7b' },
    section: { marginBottom: 20 },
    sectionTitle: { fontSize: 16, fontWeight: 700, marginBottom: 12 },
    actionsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 },
    actionBtn: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, background: 'none', color: '#f0fdf4', padding: 8, cursor: 'pointer' },
    actionIcon: { width: 52, height: 52, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' },
    alertCard: { display: 'flex', alignItems: 'center', gap: 12, borderLeft: '3px solid', padding: '12px 14px' },
    alertIcon: { width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.05)' },
    alertTitle: { fontSize: 13, fontWeight: 600, marginBottom: 2 },
    alertDesc: { fontSize: 12, color: '#a7c4b5', lineHeight: 1.4 },
    alertTime: { fontSize: 10, color: '#6b8f7b', whiteSpace: 'nowrap' },
    aiCta: {
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: 16, borderRadius: 16, cursor: 'pointer',
        background: 'linear-gradient(135deg, rgba(34,197,94,0.1), rgba(34,197,94,0.03))',
        border: '1px solid rgba(34,197,94,0.2)', marginBottom: 8,
        transition: 'all 0.2s',
    },
    aiCtaLeft: { display: 'flex', alignItems: 'center', gap: 12 },
};

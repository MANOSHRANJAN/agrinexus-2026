import { useState } from 'react';
import { commodities, mandis, estimateTransportCost, getBestMandi } from '../data/mandiData';
import { TrendingUp, TrendingDown, Minus, MapPin, Truck, ArrowRight, Search, BarChart3, Star } from 'lucide-react';

export default function MandiPrices() {
    const [selectedCommodity, setSelectedCommodity] = useState('paddy');
    const [selectedMandi, setSelectedMandi] = useState('guwahati');
    const [period, setPeriod] = useState('7d');

    const commodity = commodities.find(c => c.id === selectedCommodity);
    const mandi = mandis.find(m => m.id === selectedMandi);
    const priceData = commodity?.prices[selectedMandi];
    const bestMandi = getBestMandi(selectedCommodity);
    const history = period === '7d' ? commodity?.history7d : commodity?.history30d;

    const TrendIcon = ({ trend }) => {
        if (trend === 'up') return <TrendingUp size={14} color="#22c55e" />;
        if (trend === 'down') return <TrendingDown size={14} color="#ef4444" />;
        return <Minus size={14} color="#a7c4b5" />;
    };

    // Mini sparkline chart
    const Sparkline = ({ data, width = 200, height = 50 }) => {
        if (!data || data.length === 0) return null;
        const min = Math.min(...data);
        const max = Math.max(...data);
        const range = max - min || 1;
        const points = data.map((v, i) => {
            const x = (i / (data.length - 1)) * width;
            const y = height - ((v - min) / range) * height;
            return `${x},${y}`;
        }).join(' ');
        const isUp = data[data.length - 1] >= data[0];
        const color = isUp ? '#22c55e' : '#ef4444';
        return (
            <svg width={width} height={height} style={{ display: 'block' }}>
                <defs>
                    <linearGradient id={`grad-${selectedCommodity}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={color} stopOpacity="0.3" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </linearGradient>
                </defs>
                <polygon points={`0,${height} ${points} ${width},${height}`} fill={`url(#grad-${selectedCommodity})`} />
                <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        );
    };

    const demandColors = { 'very-high': '#ef4444', 'high': '#f59e0b', 'medium': '#3b82f6', 'stable': '#22c55e' };
    const demandLabels = { 'very-high': 'Very High', 'high': 'High', 'medium': 'Medium', 'stable': 'Stable' };

    return (
        <div className="page-content page-enter" style={{ padding: '0 16px' }}>
            <div style={{ padding: '20px 0 12px' }}>
                <h1 style={{ fontSize: 22, fontFamily: 'Outfit', fontWeight: 800 }}>📊 Mandi Prices</h1>
                <p style={{ fontSize: 13, color: '#a7c4b5' }}>Live commodity prices & market intelligence</p>
            </div>

            {/* Commodity Selector */}
            <div className="h-scroll" style={{ gap: 8, marginBottom: 16 }}>
                {commodities.map(c => (
                    <button key={c.id} onClick={() => setSelectedCommodity(c.id)}
                        style={{ ...styles.comChip, background: selectedCommodity === c.id ? '#22c55e' : 'var(--bg-card)', color: selectedCommodity === c.id ? '#0a0f0d' : '#a7c4b5', borderColor: selectedCommodity === c.id ? '#22c55e' : 'rgba(34,197,94,0.12)' }}>
                        {c.icon} {c.name}
                    </button>
                ))}
            </div>

            {/* Main Price Card */}
            {priceData && (
                <div className="card-glossy" style={styles.mainCard}>
                    <div style={styles.priceHeader}>
                        <div>
                            <span style={{ fontSize: 32 }}>{commodity.icon}</span>
                            <h2 style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{commodity.name}</h2>
                            <p style={{ fontSize: 12, color: '#a7c4b5' }}><MapPin size={12} /> {mandi?.name}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: 32, fontWeight: 800, fontFamily: 'Outfit', color: '#22c55e' }}>₹{priceData.current}</p>
                            <p style={{ fontSize: 12, color: '#6b8f7b' }}>per {commodity.unit}</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end', marginTop: 4 }}>
                                <TrendIcon trend={priceData.trend} />
                                <span style={{ fontSize: 13, fontWeight: 600, color: priceData.change >= 0 ? '#22c55e' : '#ef4444' }}>
                                    {priceData.change >= 0 ? '+' : ''}{priceData.change}%
                                </span>
                            </div>
                        </div>
                    </div>

                    <div style={styles.priceRange}>
                        <span style={{ fontSize: 11, color: '#6b8f7b' }}>Low: ₹{priceData.min}</span>
                        <div style={styles.rangeBar}>
                            <div style={{ ...styles.rangeFill, width: `${((priceData.current - priceData.min) / (priceData.max - priceData.min)) * 100}%` }} />
                        </div>
                        <span style={{ fontSize: 11, color: '#6b8f7b' }}>High: ₹{priceData.max}</span>
                    </div>

                    {commodity.msp && (
                        <div style={styles.mspRow}>
                            <span style={{ fontSize: 12, color: '#a7c4b5' }}>MSP: ₹{commodity.msp}/{commodity.unit}</span>
                            <span className={`badge ${priceData.current >= commodity.msp ? 'badge-primary' : 'badge-danger'}`}>
                                {priceData.current >= commodity.msp ? 'Above MSP ✓' : 'Below MSP ⚠'}
                            </span>
                        </div>
                    )}
                </div>
            )}

            {/* Chart */}
            <div className="card" style={{ padding: 16, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 600 }}>Price Trend</h3>
                    <div style={{ display: 'flex', gap: 4 }}>
                        {['7d', '30d'].map(p => (
                            <button key={p} onClick={() => setPeriod(p)}
                                style={{ ...styles.periodBtn, background: period === p ? '#22c55e' : 'transparent', color: period === p ? '#0a0f0d' : '#6b8f7b' }}>
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
                <Sparkline data={history} width={320} height={80} />
            </div>

            {/* Mandi Selector */}
            <div style={{ marginBottom: 16 }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Select Mandi</h3>
                <div className="h-scroll" style={{ gap: 8 }}>
                    {mandis.filter(m => commodity?.prices[m.id]).map(m => (
                        <button key={m.id} onClick={() => setSelectedMandi(m.id)}
                            style={{ ...styles.mandiChip, borderColor: selectedMandi === m.id ? '#22c55e' : 'rgba(34,197,94,0.12)', background: selectedMandi === m.id ? 'rgba(34,197,94,0.1)' : 'var(--bg-card)' }}>
                            <MapPin size={12} color={selectedMandi === m.id ? '#22c55e' : '#6b8f7b'} />
                            <span style={{ fontSize: 12, fontWeight: 500 }}>{m.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Best Mandi */}
            {bestMandi && (
                <div className="card-glossy" style={styles.bestCard}>
                    <Star size={18} color="#f59e0b" />
                    <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 13, fontWeight: 600 }}>Best Price: {bestMandi.mandi.name}</p>
                        <p style={{ fontSize: 12, color: '#a7c4b5' }}>{bestMandi.mandi.state} • {bestMandi.mandi.distance} km away</p>
                    </div>
                    <span style={{ fontSize: 18, fontWeight: 800, fontFamily: 'Outfit', color: '#22c55e' }}>₹{bestMandi.current}</span>
                </div>
            )}

            {/* Transport Estimator */}
            {mandi && mandi.distance > 0 && (
                <div className="card" style={{ padding: 14, marginTop: 12, marginBottom: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <Truck size={16} color="#a7c4b5" />
                        <span style={{ fontSize: 13, fontWeight: 600 }}>Transport Estimate</span>
                    </div>
                    <div style={styles.transportGrid}>
                        {['truck', 'tempo', 'pickup'].map(v => (
                            <div key={v} style={styles.transportItem}>
                                <span style={{ fontSize: 11, color: '#6b8f7b', textTransform: 'capitalize' }}>{v}</span>
                                <span style={{ fontSize: 14, fontWeight: 700, color: '#f59e0b' }}>₹{estimateTransportCost(mandi.distance, 10, v).toLocaleString()}</span>
                                <span style={{ fontSize: 10, color: '#6b8f7b' }}>10 qtl</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* All Commodities Quick View */}
            <div style={{ marginBottom: 16 }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>All Commodities</h3>
                {commodities.map(c => {
                    const p = c.prices.guwahati || c.prices[Object.keys(c.prices)[0]];
                    if (!p) return null;
                    return (
                        <div key={c.id} className="card" style={styles.comRow} onClick={() => setSelectedCommodity(c.id)}>
                            <span style={{ fontSize: 24 }}>{c.icon}</span>
                            <div style={{ flex: 1 }}>
                                <p style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</p>
                                <span style={{ fontSize: 11, color: '#6b8f7b' }}>Demand: <span style={{ color: demandColors[c.demandForecast] }}>{demandLabels[c.demandForecast]}</span></span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontSize: 15, fontWeight: 700, color: '#22c55e' }}>₹{p.current}</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 3, justifyContent: 'flex-end' }}>
                                    <TrendIcon trend={p.trend} />
                                    <span style={{ fontSize: 11, color: p.change >= 0 ? '#22c55e' : '#ef4444' }}>{p.change >= 0 ? '+' : ''}{p.change}%</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div style={{ height: 20 }} />
        </div>
    );
}

const styles = {
    comChip: { display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 20, fontSize: 12, fontWeight: 500, border: '1px solid', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' },
    mainCard: { padding: 18, marginBottom: 16 },
    priceHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
    priceRange: { display: 'flex', alignItems: 'center', gap: 8 },
    rangeBar: { flex: 1, height: 4, background: 'rgba(34,197,94,0.1)', borderRadius: 10 },
    rangeFill: { height: '100%', background: 'linear-gradient(90deg, #22c55e, #f59e0b)', borderRadius: 10, transition: 'width 0.3s' },
    mspRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, paddingTop: 10, borderTop: '1px solid rgba(34,197,94,0.08)' },
    periodBtn: { padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'all 0.2s' },
    mandiChip: { display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', borderRadius: 12, border: '1px solid', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s', color: '#f0fdf4' },
    bestCard: { display: 'flex', alignItems: 'center', gap: 12, padding: 14 },
    transportGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 },
    transportItem: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: 10, background: 'rgba(34,197,94,0.04)', borderRadius: 10 },
    comRow: { display: 'flex', alignItems: 'center', gap: 12, padding: 12, marginBottom: 8, cursor: 'pointer' },
};

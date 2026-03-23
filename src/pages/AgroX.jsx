import { useState } from 'react';
import { crops, soilTypes, growthStages, nutrientDeficiencies, getRecommendation, estimateCost } from '../data/agroData';
import { useNavigate } from 'react-router-dom';
import { Leaf, FlaskConical, Calendar, DollarSign, ArrowRight, ChevronRight, Beaker, Info, ShoppingCart } from 'lucide-react';

export default function AgroX() {
    const [selectedCrop, setSelectedCrop] = useState('paddy');
    const [selectedSoil, setSelectedSoil] = useState('loamy');
    const [selectedStage, setSelectedStage] = useState('tillering');
    const [showResult, setShowResult] = useState(false);
    const [mode, setMode] = useState('chemical'); // chemical | organic
    const navigate = useNavigate();

    const schedule = getRecommendation(selectedCrop, selectedSoil);
    const cost = schedule ? estimateCost(schedule) : 0;

    return (
        <div className="page-content page-enter" style={{ padding: '0 16px' }}>
            {/* Header */}
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>🧪 AgroX</h1>
                    <p style={styles.subtitle}>Smart Fertilizer & Crop Advisory</p>
                </div>
            </div>

            {/* Crop Selector */}
            <div style={styles.section}>
                <label style={styles.label}><Leaf size={14} /> Select Crop</label>
                <div className="h-scroll" style={{ gap: 8 }}>
                    {crops.map(c => (
                        <button key={c.id} onClick={() => setSelectedCrop(c.id)}
                            style={{ ...styles.chipBtn, borderColor: selectedCrop === c.id ? '#22c55e' : 'rgba(34,197,94,0.12)', background: selectedCrop === c.id ? 'rgba(34,197,94,0.12)' : 'var(--bg-card)' }}>
                            <span>{c.icon}</span> {c.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Soil Selector */}
            <div style={styles.section}>
                <label style={styles.label}><FlaskConical size={14} /> Soil Type</label>
                <div className="h-scroll" style={{ gap: 8 }}>
                    {soilTypes.slice(0, 6).map(s => (
                        <button key={s.id} onClick={() => setSelectedSoil(s.id)}
                            style={{ ...styles.chipBtn, borderColor: selectedSoil === s.id ? '#22c55e' : 'rgba(34,197,94,0.12)', background: selectedSoil === s.id ? 'rgba(34,197,94,0.12)' : 'var(--bg-card)' }}>
                            {s.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stage Selector */}
            <div style={styles.section}>
                <label style={styles.label}><Calendar size={14} /> Growth Stage</label>
                <select className="input" value={selectedStage} onChange={e => setSelectedStage(e.target.value)}>
                    {growthStages.map(g => (
                        <option key={g.id} value={g.id}>{g.name} ({g.days} days)</option>
                    ))}
                </select>
            </div>

            {/* Mode Toggle */}
            <div style={styles.toggleWrap}>
                <button onClick={() => setMode('chemical')} style={{ ...styles.toggleBtn, background: mode === 'chemical' ? '#22c55e' : 'transparent', color: mode === 'chemical' ? '#0a0f0d' : '#a7c4b5' }}>
                    🧪 Chemical
                </button>
                <button onClick={() => setMode('organic')} style={{ ...styles.toggleBtn, background: mode === 'organic' ? '#22c55e' : 'transparent', color: mode === 'organic' ? '#0a0f0d' : '#a7c4b5' }}>
                    🌿 Organic
                </button>
            </div>

            {/* Get Recommendation Button */}
            <button className="btn btn-primary btn-full btn-lg" style={{ marginBottom: 20 }} onClick={() => setShowResult(true)}>
                Get Fertilizer Plan <ChevronRight size={18} />
            </button>

            {/* Results */}
            {showResult && schedule && (
                <div style={{ animation: 'slideUp 0.4s ease' }}>
                    {/* Summary Card */}
                    <div className="card-glossy" style={styles.summaryCard}>
                        <div style={styles.summaryRow}>
                            <div style={styles.summaryItem}>
                                <span style={{ color: '#22c55e', fontSize: 12, fontWeight: 600 }}>CROP</span>
                                <span style={{ fontSize: 16, fontWeight: 700 }}>{crops.find(c => c.id === selectedCrop)?.icon} {crops.find(c => c.id === selectedCrop)?.name}</span>
                            </div>
                            <div style={styles.summaryItem}>
                                <span style={{ color: '#22c55e', fontSize: 12, fontWeight: 600 }}>SOIL</span>
                                <span style={{ fontSize: 16, fontWeight: 700 }}>{soilTypes.find(s => s.id === selectedSoil)?.name}</span>
                            </div>
                        </div>
                        <div style={styles.costRow}>
                            <DollarSign size={18} color="#f59e0b" />
                            <span style={{ fontSize: 13, color: '#a7c4b5' }}>Estimated Cost:</span>
                            <span style={{ fontSize: 20, fontWeight: 800, fontFamily: 'Outfit', color: '#f59e0b' }}>₹{cost.toLocaleString()}/acre</span>
                        </div>
                    </div>

                    {/* Timeline */}
                    <h3 style={{ fontSize: 16, fontWeight: 700, margin: '20px 0 12px' }}>📋 Fertilizer Schedule</h3>
                    <div style={styles.timeline}>
                        {schedule.map((stage, i) => (
                            <div key={i} style={styles.timelineItem}>
                                <div style={styles.timelineDot}>
                                    <span style={{ fontSize: 18 }}>{stage.icon}</span>
                                    {i < schedule.length - 1 && <div style={styles.timelineLine} />}
                                </div>
                                <div className="card" style={{ flex: 1, padding: 14 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                        <h4 style={{ fontSize: 14, fontWeight: 600 }}>{stage.stage}</h4>
                                        <span className="badge badge-primary" style={{ fontSize: 10 }}>{stage.timing}</span>
                                    </div>
                                    {stage.fertilizers.map((f, j) => (
                                        <div key={j} style={styles.fertRow}>
                                            <div style={{ flex: 1 }}>
                                                <p style={{ fontSize: 13, fontWeight: 600 }}>{f.name}</p>
                                                <p style={{ fontSize: 11, color: '#6b8f7b' }}>{f.purpose}</p>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <p style={{ fontSize: 13, fontWeight: 700, color: '#22c55e' }}>{f.dose}</p>
                                                <p style={{ fontSize: 10, color: '#6b8f7b' }}>{f.npk}</p>
                                            </div>
                                        </div>
                                    ))}
                                    <button className="btn btn-sm btn-outline" style={{ marginTop: 8, fontSize: 11 }}
                                        onClick={() => navigate('/market')}>
                                        <ShoppingCart size={12} /> Buy Fertilizers
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Deficiency Cards */}
                    <h3 style={{ fontSize: 16, fontWeight: 700, margin: '24px 0 12px' }}>⚠️ Common Deficiencies</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                        {nutrientDeficiencies.slice(0, 4).map((d, i) => (
                            <div key={i} className="card" style={styles.defCard}>
                                <div style={styles.defIcon}>{d.icon}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                        <p style={{ fontSize: 13, fontWeight: 600 }}>{d.nutrient}</p>
                                        <span className={`badge badge-${d.severity === 'high' ? 'danger' : d.severity === 'medium' ? 'warning' : 'info'}`}>{d.severity}</span>
                                    </div>
                                    <p style={{ fontSize: 12, color: '#a7c4b5', marginBottom: 4 }}>{d.symptoms}</p>
                                    <p style={{ fontSize: 12, color: '#22c55e' }}>💊 {d.solution}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div style={{ height: 20 }} />
        </div>
    );
}

const styles = {
    header: { padding: '20px 0 16px' },
    title: { fontSize: 24, fontFamily: 'Outfit', fontWeight: 800 },
    subtitle: { fontSize: 13, color: '#a7c4b5', marginTop: 4 },
    section: { marginBottom: 16 },
    label: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: '#a7c4b5', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
    chipBtn: {
        display: 'flex', alignItems: 'center', gap: 6, padding: '10px 16px',
        borderRadius: 20, fontSize: 13, fontWeight: 500, border: '1.5px solid',
        cursor: 'pointer', color: '#f0fdf4', whiteSpace: 'nowrap', transition: 'all 0.2s',
    },
    toggleWrap: {
        display: 'flex', borderRadius: 12, overflow: 'hidden', marginBottom: 16,
        border: '1px solid rgba(34,197,94,0.15)',
    },
    toggleBtn: {
        flex: 1, padding: '10px 16px', fontSize: 13, fontWeight: 600,
        cursor: 'pointer', transition: 'all 0.2s', border: 'none',
    },
    summaryCard: { padding: 16, marginBottom: 4 },
    summaryRow: { display: 'flex', gap: 16, marginBottom: 12 },
    summaryItem: { display: 'flex', flexDirection: 'column', gap: 4 },
    costRow: { display: 'flex', alignItems: 'center', gap: 8, padding: '10px 0 0', borderTop: '1px solid rgba(34,197,94,0.1)' },
    timeline: { display: 'flex', flexDirection: 'column', gap: 12 },
    timelineItem: { display: 'flex', gap: 12 },
    timelineDot: { display: 'flex', flexDirection: 'column', alignItems: 'center', width: 36 },
    timelineLine: { width: 2, flex: 1, background: 'rgba(34,197,94,0.15)', marginTop: 4 },
    fertRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid rgba(34,197,94,0.06)' },
    defCard: { display: 'flex', gap: 12, padding: 14 },
    defIcon: { width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 },
};

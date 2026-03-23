import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Sprout, Layers, Ruler, Droplets, ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { completeOnboarding, assamDistricts, irrigationTypes } from '../services/farmerProfile';
import { crops, soilTypes } from '../data/agroData';

const steps = [
    { title: 'Location', subtitle: 'Where is your farm?', icon: <MapPin size={24} /> },
    { title: 'Crops', subtitle: 'What do you grow?', icon: <Sprout size={24} /> },
    { title: 'Soil', subtitle: 'Your soil type', icon: <Layers size={24} /> },
    { title: 'Farm Size', subtitle: 'How big is your farm?', icon: <Ruler size={24} /> },
    { title: 'Irrigation', subtitle: 'Water source', icon: <Droplets size={24} /> },
];

export default function Onboarding() {
    const [step, setStep] = useState(0);
    const [data, setData] = useState({
        name: '', village: '', district: 'Kamrup Metro', state: 'Assam',
        crops: [], soilType: 'loamy', farmSize: 2, farmUnit: 'acres', irrigationType: 'rainfed',
    });
    const navigate = useNavigate();

    const update = (k, v) => setData(p => ({ ...p, [k]: v }));
    const toggleCrop = (id) => {
        setData(p => ({
            ...p,
            crops: p.crops.includes(id) ? p.crops.filter(c => c !== id) : [...p.crops, id],
        }));
    };

    const finish = () => {
        completeOnboarding(data);
        navigate('/home', { replace: true });
    };

    const canNext = () => {
        if (step === 0) return data.name.length > 0;
        if (step === 1) return data.crops.length > 0;
        return true;
    };

    return (
        <div style={styles.container}>
            {/* Progress */}
            <div style={styles.progress}>
                {steps.map((_, i) => (
                    <div key={i} style={{ ...styles.dot, background: i <= step ? '#4CAF50' : '#E5E5EA', width: i === step ? 24 : 8 }} />
                ))}
            </div>

            <div style={styles.stepHeader}>
                <div style={{ ...styles.stepIcon, color: '#4CAF50' }}>{steps[step].icon}</div>
                <h2 style={styles.stepTitle}>{steps[step].title}</h2>
                <p style={styles.stepSub}>{steps[step].subtitle}</p>
            </div>

            <div style={styles.body}>
                {step === 0 && (
                    <div style={styles.form}>
                        <div className="input-group">
                            <label>Your Name</label>
                            <input className="input" placeholder="Enter your name" value={data.name} onChange={e => update('name', e.target.value)} />
                        </div>
                        <div className="input-group">
                            <label>Village / Town</label>
                            <input className="input" placeholder="Enter village name" value={data.village} onChange={e => update('village', e.target.value)} />
                        </div>
                        <div className="input-group">
                            <label>District</label>
                            <select className="input" value={data.district} onChange={e => update('district', e.target.value)}>
                                {assamDistricts.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                        <div className="input-group">
                            <label>State</label>
                            <select className="input" value={data.state} onChange={e => update('state', e.target.value)}>
                                {['Assam', 'West Bengal', 'Bihar', 'Uttar Pradesh', 'Madhya Pradesh', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Punjab', 'Haryana', 'Rajasthan', 'Gujarat', 'Odisha', 'Jharkhand', 'Chhattisgarh'].map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>
                )}

                {step === 1 && (
                    <div style={styles.grid}>
                        {crops.map(c => (
                            <button key={c.id} onClick={() => toggleCrop(c.id)}
                                style={{ ...styles.gridItem, borderColor: data.crops.includes(c.id) ? '#4CAF50' : '#E5E5EA', background: data.crops.includes(c.id) ? 'rgba(76,175,80,0.08)' : '#FFFFFF' }}>
                                <span style={{ fontSize: 28 }}>{c.icon}</span>
                                <span style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</span>
                                {data.crops.includes(c.id) && <Check size={16} color="#4CAF50" style={{ position: 'absolute', top: 8, right: 8 }} />}
                            </button>
                        ))}
                    </div>
                )}

                {step === 2 && (
                    <div style={styles.grid}>
                        {soilTypes.map(s => (
                            <button key={s.id} onClick={() => update('soilType', s.id)}
                                style={{ ...styles.gridItem, borderColor: data.soilType === s.id ? '#4CAF50' : '#E5E5EA', background: data.soilType === s.id ? 'rgba(76,175,80,0.08)' : '#FFFFFF' }}>
                                <span style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</span>
                                <span style={{ fontSize: 11, color: '#6E6E73' }}>pH {s.ph}</span>
                                {data.soilType === s.id && <Check size={16} color="#4CAF50" style={{ position: 'absolute', top: 8, right: 8 }} />}
                            </button>
                        ))}
                    </div>
                )}

                {step === 3 && (
                    <div style={styles.form}>
                        <div className="input-group">
                            <label>Farm Size</label>
                            <div style={{ display: 'flex', gap: 12 }}>
                                <input className="input" type="number" style={{ flex: 1 }} value={data.farmSize} onChange={e => update('farmSize', Number(e.target.value))} min={0} />
                                <select className="input" style={{ width: 120 }} value={data.farmUnit} onChange={e => update('farmUnit', e.target.value)}>
                                    <option value="acres">Acres</option>
                                    <option value="bigha">Bigha</option>
                                    <option value="hectare">Hectare</option>
                                </select>
                            </div>
                        </div>
                        <div style={styles.sizeViz}>
                            <div style={styles.sizeIcon}>🌱</div>
                            <p style={{ fontSize: 32, fontWeight: 800, fontFamily: 'Outfit', color: '#4CAF50' }}>{data.farmSize}</p>
                            <p style={{ fontSize: 14, color: '#6E6E73' }}>{data.farmUnit}</p>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div style={styles.grid}>
                        {irrigationTypes.map(t => (
                            <button key={t.id} onClick={() => update('irrigationType', t.id)}
                                style={{ ...styles.gridItem, borderColor: data.irrigationType === t.id ? '#4CAF50' : '#E5E5EA', background: data.irrigationType === t.id ? 'rgba(76,175,80,0.08)' : '#FFFFFF' }}>
                                <span style={{ fontSize: 28 }}>{t.icon}</span>
                                <span style={{ fontSize: 13, fontWeight: 500 }}>{t.name}</span>
                                {data.irrigationType === t.id && <Check size={16} color="#4CAF50" style={{ position: 'absolute', top: 8, right: 8 }} />}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div style={styles.footer}>
                {step > 0 && (
                    <button className="btn btn-secondary" onClick={() => setStep(s => s - 1)}>
                        <ChevronLeft size={18} /> Back
                    </button>
                )}
                <div style={{ flex: 1 }} />
                {step < steps.length - 1 ? (
                    <button className="btn btn-primary" onClick={() => setStep(s => s + 1)} disabled={!canNext()}>
                        Next <ChevronRight size={18} />
                    </button>
                ) : (
                    <button className="btn btn-primary btn-lg" onClick={finish}>
                        Start Farming 🚀
                    </button>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: { minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: '24px 20px', background: '#F5F5F7' },
    progress: { display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 32 },
    dot: { height: 8, borderRadius: 10, transition: 'all 0.3s ease' },
    stepHeader: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginBottom: 28 },
    stepIcon: { width: 56, height: 56, borderRadius: 16, background: 'rgba(76,175,80,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    stepTitle: { fontSize: 24, fontFamily: 'Outfit', fontWeight: 700 },
    stepSub: { fontSize: 14, color: '#6E6E73' },
    body: { flex: 1, overflow: 'auto' },
    form: { display: 'flex', flexDirection: 'column', gap: 16 },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 },
    gridItem: {
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 6, padding: '16px 8px', borderRadius: 14, border: '1.5px solid',
        cursor: 'pointer', transition: 'all 0.2s', position: 'relative', textAlign: 'center',
        color: '#1D1D1F', background: '#FFFFFF',
    },
    sizeViz: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 32 },
    sizeIcon: { fontSize: 48 },
    footer: { display: 'flex', alignItems: 'center', gap: 12, paddingTop: 20 },
};

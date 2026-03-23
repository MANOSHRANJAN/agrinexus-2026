import { useState } from 'react';
import { ArrowLeft, Camera, Image, Mic } from 'lucide-react';
import { t } from '../services/i18n';
import { getAIResponse } from '../services/chatService';

export default function CropDoctor({ onClose, onNavigate, closing }) {
    const [result, setResult] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);

    const simulateDiagnosis = async (method) => {
        setAnalyzing(true);
        // Simulate analysis delay
        await new Promise(r => setTimeout(r, 1800));
        const response = await getAIResponse('my rice leaves have brown spots');
        setAnalyzing(false);

        if (response.type === 'disease') {
            setResult(response.data);
        } else {
            setResult({
                disease: 'Leaf Blight',
                confidence: '87%',
                severity: 'Moderate',
                description: 'Fungal infection causing brown lesions on leaves.',
                treatment: ['Remove affected leaves', 'Apply Mancozeb 2.5g/L', 'Ensure proper spacing'],
                recovery: '10-14 days'
            });
        }
    };

    const handleCapture = () => {
        // In real app, activate camera. Here simulate.
        simulateDiagnosis('camera');
    };

    const handleGallery = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = () => simulateDiagnosis('gallery');
        input.click();
    };

    return (
        <div className={`overlay-screen ${closing ? 'closing' : ''}`}>
            {/* Top */}
            <div className="overlay-topbar">
                <button className="overlay-back" onClick={onClose}>
                    <ArrowLeft size={20} /> {t('back')}
                </button>
                <span className="overlay-title">{t('crop_doctor')}</span>
                <div style={{ width: 20 }} />
            </div>

            {/* Camera area */}
            <div className="overlay-body" style={{ alignItems: 'center', justifyContent: 'center', gap: 16 }}>
                {analyzing ? (
                    <>
                        <div style={{
                            width: 120, height: 120, borderRadius: '50%',
                            background: 'var(--bg-tertiary)', border: '3px solid var(--border)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <span style={{ fontSize: 50, animation: 'spin 2s linear infinite', display: 'inline-block' }}>🔬</span>
                        </div>
                        <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-secondary)' }}>Analyzing...</p>
                        <p style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center' }}>
                            Our AI is examining your crop image
                        </p>
                    </>
                ) : !result ? (
                    <>
                        {/* Camera viewfinder placeholder */}
                        <div style={{
                            width: '100%', maxWidth: 300, aspectRatio: '1', borderRadius: 'var(--radius-xl)',
                            background: 'var(--bg-tertiary)', border: '2px dashed var(--border-strong)',
                            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12
                        }}>
                            <Camera size={48} color="var(--text-muted)" />
                            <p style={{ fontSize: 14, color: 'var(--text-muted)', textAlign: 'center' }}>
                                Point at affected<br />crop area
                            </p>
                        </div>
                    </>
                ) : (
                    /* Show empty when result is present - result shows as overlay */
                    <div style={{ flex: 1 }} />
                )}
            </div>

            {/* 3 buttons */}
            {!analyzing && !result && (
                <div className="overlay-footer" style={{ display: 'flex', gap: 10 }}>
                    <button className="action-btn-big" style={{ flex: 1 }} onClick={handleCapture}>
                        <Camera size={28} color="var(--primary)" />
                        <span>{t('take_photo')}</span>
                    </button>
                    <button className="action-btn-big" style={{ flex: 1 }} onClick={handleGallery}>
                        <Image size={28} color="var(--accent)" />
                        <span>{t('gallery')}</span>
                    </button>
                    <button className="action-btn-big" style={{ flex: 1 }} onClick={() => simulateDiagnosis('voice')}>
                        <Mic size={28} color="var(--info)" />
                        <span>{t('describe')}</span>
                    </button>
                </div>
            )}

            {/* Result Overlay */}
            {result && (
                <div className="result-overlay">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                        <h3 style={{ fontSize: 18, fontWeight: 700 }}>{t('detected')}</h3>
                        <span className={`badge-ag ${result.severity === 'Severe' ? 'red' : 'amber'}`}>
                            {result.severity}
                        </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                        <span style={{ fontSize: 36 }}>🦠</span>
                        <div>
                            <h2 style={{ fontSize: 20, fontWeight: 800 }}>{result.disease}</h2>
                            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t('confidence')}: {result.confidence}</p>
                        </div>
                    </div>

                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
                        {result.description}
                    </p>

                    <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>{t('treatment')}</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
                        {result.treatment.map((step, i) => (
                            <div key={i} style={{ display: 'flex', gap: 8, fontSize: 13 }}>
                                <span style={{ color: 'var(--primary)', fontWeight: 700, minWidth: 18 }}>{i + 1}.</span>
                                <span style={{ color: 'var(--text-secondary)' }}>{step}</span>
                            </div>
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: 8 }}>
                        <button className="btn-ag" style={{ flex: 1 }} onClick={() => onNavigate('marketplace')}>
                            {t('buy_inputs')}
                        </button>
                        <button className="btn-ag btn-ag-secondary" style={{ flex: 1 }}
                            onClick={() => { setResult(null); }}>
                            Scan Again
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

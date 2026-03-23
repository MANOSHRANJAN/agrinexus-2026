import { useState } from 'react';
import { ArrowLeft, Phone, Video, Camera, Check } from 'lucide-react';
import { t } from '../services/i18n';

const experts = [
    { name: 'Dr. Priya Bora', specialty: 'Crop Diseases', avatar: '👩‍🔬', location: 'AAU, Jorhat' },
    { name: 'Dr. Rajesh Sharma', specialty: 'Soil Science', avatar: '👨‍⚕️', location: 'ICAR, Delhi' },
];

export default function ExpertScreen({ onClose, onNavigate, closing }) {
    const [action, setAction] = useState(null); // 'call' | 'video' | 'photo'
    const [confirmed, setConfirmed] = useState(false);

    const handleAction = (type) => {
        setAction(type);
        // Simulate connection delay
        setTimeout(() => setConfirmed(true), 1500);
    };

    if (confirmed) {
        const labels = { call: t('call_expert'), video: t('video_expert'), photo: t('send_photo') };
        const icons = { call: '📞', video: '🎥', photo: '📸' };
        return (
            <div className={`overlay-screen ${closing ? 'closing' : ''}`}>
                <div className="overlay-body" style={{ alignItems: 'center', justifyContent: 'center', gap: 20 }}>
                    <div style={{
                        width: 100, height: 100, borderRadius: '50%',
                        background: 'rgba(34,197,94,0.15)', border: '2px solid var(--primary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <Check size={48} color="var(--primary)" />
                    </div>
                    <h2 style={{ fontSize: 22, fontWeight: 800 }}>{t('booked')}</h2>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', textAlign: 'center' }}>
                        {labels[action]} — {experts[0].name}
                    </p>
                    <div className="card-ag" style={{ padding: 16, width: '100%', maxWidth: 300 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13 }}>
                            <span style={{ color: 'var(--text-muted)' }}>Mode</span>
                            <span style={{ fontWeight: 600 }}>{icons[action]} {labels[action]}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, borderTop: '1px solid var(--border)' }}>
                            <span style={{ color: 'var(--text-muted)' }}>{t('expert')}</span>
                            <span style={{ fontWeight: 600 }}>{experts[0].name}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, borderTop: '1px solid var(--border)' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Fee</span>
                            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>₹150</span>
                        </div>
                    </div>
                </div>
                <div className="overlay-footer">
                    <button className="btn-ag" onClick={() => { setConfirmed(false); setAction(null); onClose(); }}>
                        {t('back')}
                    </button>
                </div>
            </div>
        );
    }

    if (action) {
        return (
            <div className={`overlay-screen ${closing ? 'closing' : ''}`}>
                <div className="overlay-body" style={{ alignItems: 'center', justifyContent: 'center', gap: 20 }}>
                    <div style={{
                        width: 100, height: 100, borderRadius: '50%',
                        background: 'var(--bg-tertiary)', border: '2px solid var(--border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <span style={{ fontSize: 44, animation: 'breathe 1.5s ease-in-out infinite' }}>
                            {action === 'call' ? '📞' : action === 'video' ? '🎥' : '📸'}
                        </span>
                    </div>
                    <p style={{ fontSize: 16, fontWeight: 600 }}>{t('connecting')}</p>
                    <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{experts[0].name}</p>
                </div>
            </div>
        );
    }

    return (
        <div className={`overlay-screen ${closing ? 'closing' : ''}`}>
            {/* Top */}
            <div className="overlay-topbar">
                <button className="overlay-back" onClick={onClose}>
                    <ArrowLeft size={20} /> {t('back')}
                </button>
                <span className="overlay-title">{t('expert')}</span>
                <div style={{ width: 20 }} />
            </div>

            {/* Expert info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px 16px' }}>
                <span style={{ fontSize: 40 }}>{experts[0].avatar}</span>
                <div>
                    <p style={{ fontSize: 15, fontWeight: 700 }}>{experts[0].name}</p>
                    <p style={{ fontSize: 12, color: 'var(--primary)' }}>{experts[0].specialty}</p>
                    <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{experts[0].location} • Available Now</p>
                </div>
            </div>

            {/* 3 big buttons */}
            <div className="overlay-body" style={{ gap: 12, justifyContent: 'center' }}>
                <button className="action-btn-big"
                    style={{ flex: 1, gap: 14, background: 'linear-gradient(135deg, rgba(34,197,94,0.08), var(--bg-card))' }}
                    onClick={() => handleAction('call')}
                >
                    <Phone size={44} color="#22c55e" />
                    <span style={{ fontSize: 18, fontWeight: 700 }}>{t('call_expert')}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Voice consultation</span>
                </button>

                <button className="action-btn-big"
                    style={{ flex: 1, gap: 14, background: 'linear-gradient(135deg, rgba(59,130,246,0.08), var(--bg-card))' }}
                    onClick={() => handleAction('video')}
                >
                    <Video size={44} color="#3b82f6" />
                    <span style={{ fontSize: 18, fontWeight: 700 }}>{t('video_expert')}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Show your crop live</span>
                </button>

                <button className="action-btn-big"
                    style={{ flex: 1, gap: 14, background: 'linear-gradient(135deg, rgba(245,158,11,0.08), var(--bg-card))' }}
                    onClick={() => handleAction('photo')}
                >
                    <Camera size={44} color="#f59e0b" />
                    <span style={{ fontSize: 18, fontWeight: 700 }}>{t('send_photo')}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Send crop photos</span>
                </button>
            </div>

            <div className="overlay-footer" />
        </div>
    );
}

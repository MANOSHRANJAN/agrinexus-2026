import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, User } from 'lucide-react';

export default function Login() {
    const [loading, setLoading] = useState(null);
    const navigate = useNavigate();

    const handleGoogleLogin = () => {
        setLoading('google');
        setTimeout(() => {
            localStorage.setItem('agrinexus_login', 'google');
            navigate('/onboarding', { replace: true });
        }, 1200);
    };

    const handleGuestMode = () => {
        setLoading('guest');
        setTimeout(() => {
            localStorage.setItem('agrinexus_login', 'guest');
            navigate('/onboarding', { replace: true });
        }, 800);
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.logoWrap}>
                    <span style={{ fontSize: 44 }}>🌾</span>
                </div>
                <h1 style={styles.title}>Agri Nexus</h1>
                <p style={styles.subtitle}>Your AI-Powered Farming Companion</p>
                <p style={styles.desc}>Smart advisory • Market prices • Expert connect</p>
            </div>

            <div style={styles.card}>
                {/* Google Login */}
                <button style={styles.googleBtn} onClick={handleGoogleLogin} disabled={loading !== null}>
                    {loading === 'google' ? (
                        <span style={styles.spinner} />
                    ) : (
                        <>
                            <svg width="20" height="20" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            <span>Continue with Google</span>
                            <ChevronRight size={18} style={{ marginLeft: 'auto', opacity: 0.3 }} />
                        </>
                    )}
                </button>

                <div style={styles.divider}>
                    <span style={styles.divLine} />
                    <span style={styles.divText}>or</span>
                    <span style={styles.divLine} />
                </div>

                {/* Guest Mode */}
                <button style={styles.guestBtn} onClick={handleGuestMode} disabled={loading !== null}>
                    {loading === 'guest' ? (
                        <span style={styles.spinner} />
                    ) : (
                        <>
                            <div style={styles.guestIcon}>
                                <User size={18} color="#6E6E73" />
                            </div>
                            <div style={{ textAlign: 'left' }}>
                                <span style={{ display: 'block', fontSize: 15, fontWeight: 600, color: '#1D1D1F' }}>
                                    Continue as Guest
                                </span>
                                <span style={{ display: 'block', fontSize: 12, color: '#8E8E93', marginTop: 1 }}>
                                    No sign-in required
                                </span>
                            </div>
                            <ChevronRight size={18} style={{ marginLeft: 'auto', color: '#C7C7CC' }} />
                        </>
                    )}
                </button>
            </div>

            <div style={styles.features}>
                <div style={styles.featureItem}><span>🩺</span> <span style={styles.featureText}>AI Crop Doctor</span></div>
                <span style={styles.dot}>•</span>
                <div style={styles.featureItem}><span>📊</span> <span style={styles.featureText}>Mandi Prices</span></div>
                <span style={styles.dot}>•</span>
                <div style={styles.featureItem}><span>👨‍🌾</span> <span style={styles.featureText}>Expert Help</span></div>
            </div>

            <p style={styles.terms}>
                By continuing, you agree to our{' '}
                <a href="#" style={{ color: '#4CAF50' }}>Terms</a> &{' '}
                <a href="#" style={{ color: '#4CAF50' }}>Privacy Policy</a>
            </p>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: 24,
        background: '#F5F5F7',
    },
    header: { textAlign: 'center', marginBottom: 32 },
    logoWrap: {
        width: 80, height: 80, borderRadius: '50%',
        background: 'rgba(76,175,80,0.08)', border: '2px solid rgba(76,175,80,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 16px',
    },
    title: {
        fontFamily: 'Outfit, sans-serif', fontSize: 32, fontWeight: 800,
        color: '#1D1D1F', marginBottom: 4,
    },
    subtitle: { fontSize: 15, color: '#6E6E73', fontWeight: 500 },
    desc: { fontSize: 13, color: '#8E8E93', marginTop: 4 },
    card: {
        width: '100%', maxWidth: 380, padding: 24, borderRadius: 20,
        background: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)',
    },
    googleBtn: {
        display: 'flex', alignItems: 'center', gap: 12,
        width: '100%', padding: '16px 20px', borderRadius: 14,
        background: '#FFFFFF', border: '1.5px solid #E5E5EA',
        fontSize: 15, fontWeight: 600, color: '#1D1D1F',
        cursor: 'pointer', transition: 'all 0.2s',
    },
    divider: { display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0' },
    divLine: { flex: 1, height: 1, background: '#E5E5EA' },
    divText: { fontSize: 12, color: '#8E8E93' },
    guestBtn: {
        display: 'flex', alignItems: 'center', gap: 12,
        width: '100%', padding: '14px 16px', borderRadius: 14,
        background: '#F5F5F7', border: '1.5px solid #E5E5EA',
        cursor: 'pointer', transition: 'all 0.2s',
    },
    guestIcon: {
        width: 38, height: 38, borderRadius: '50%',
        background: '#EFEFF4', display: 'flex',
        alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    },
    features: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 28 },
    featureItem: { display: 'flex', alignItems: 'center', gap: 4 },
    featureText: { fontSize: 12, color: '#8E8E93', fontWeight: 500 },
    dot: { color: '#C7C7CC', fontSize: 10 },
    spinner: {
        width: 22, height: 22, border: '2.5px solid #E5E5EA',
        borderTopColor: '#4CAF50', borderRadius: '50%', display: 'inline-block',
        animation: 'spin 0.6s linear infinite', margin: '0 auto',
    },
    terms: { fontSize: 11, color: '#8E8E93', textAlign: 'center', marginTop: 20, lineHeight: 1.6 },
};

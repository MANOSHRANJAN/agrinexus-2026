import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Splash() {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/login', { replace: true });
        }, 2500);
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div style={styles.container}>
            <div style={styles.content}>
                <div style={styles.logoWrap}>
                    <span style={{ fontSize: 56 }}>🌾</span>
                </div>
                <h1 style={styles.title}>Agri Nexus</h1>
                <p style={styles.subtitle}>AI-Powered Farming</p>
                <div style={styles.loader}>
                    <div style={styles.loaderBar} />
                </div>
            </div>
            <p style={styles.footer}>Made for Indian Farmers 🇮🇳</p>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: 24,
        background: '#FFFFFF', position: 'relative',
    },
    content: {
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
    },
    logoWrap: {
        width: 100, height: 100, borderRadius: 28,
        background: 'rgba(76,175,80,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 12,
    },
    title: {
        fontFamily: 'Outfit, sans-serif', fontSize: 36, fontWeight: 800,
        color: '#1D1D1F',
    },
    subtitle: {
        fontSize: 15, color: '#6E6E73', fontWeight: 500,
    },
    loader: {
        width: 80, height: 3, borderRadius: 2,
        background: '#E5E5EA', overflow: 'hidden', marginTop: 24,
    },
    loaderBar: {
        width: '40%', height: '100%', borderRadius: 2,
        background: '#4CAF50',
        animation: 'loaderSlide 1.5s ease-in-out infinite',
    },
    footer: {
        position: 'absolute', bottom: 40,
        fontSize: 13, color: '#8E8E93', fontWeight: 500,
    },
};

// CSS keyframe for loader slide is handled via index.css spin animation

import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { t } from '../services/i18n';
import { products } from '../data/products';

export default function MarketScreen({ onClose, onNavigate, closing }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [detail, setDetail] = useState(null);
    const trackRef = useRef(null);
    const touchStart = useRef(0);
    const touchEnd = useRef(0);

    const displayProducts = products.slice(0, 8);
    const cardWidth = 320;

    const goTo = (idx) => {
        const bounded = Math.max(0, Math.min(idx, displayProducts.length - 1));
        setCurrentIndex(bounded);
    };

    const handleTouchStart = (e) => {
        touchStart.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
        touchEnd.current = e.changedTouches[0].clientX;
        const diff = touchStart.current - touchEnd.current;
        if (Math.abs(diff) > 60) {
            goTo(diff > 0 ? currentIndex + 1 : currentIndex - 1);
        }
    };

    const current = displayProducts[currentIndex];

    return (
        <div className={`overlay-screen ${closing ? 'closing' : ''}`}>
            {/* Top */}
            <div className="overlay-topbar">
                <button className="overlay-back" onClick={onClose}>
                    <ArrowLeft size={20} /> {t('back')}
                </button>
                <span className="overlay-title">{t('marketplace')}</span>
                <div style={{ width: 20 }} />
            </div>

            {/* Swipe area */}
            <div
                className="swipe-container"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <div
                    ref={trackRef}
                    className="swipe-track"
                    style={{ transform: `translateX(${-currentIndex * (cardWidth + 16) + 20}px)` }}
                >
                    {displayProducts.map((p, i) => (
                        <div
                            key={p.id}
                            className="swipe-card"
                            style={{ width: cardWidth, opacity: i === currentIndex ? 1 : 0.5, transform: i === currentIndex ? 'scale(1)' : 'scale(0.92)', transition: 'all 0.35s ease' }}
                            onClick={() => setDetail(p)}
                        >
                            <div className="swipe-card-img">
                                <span>{p.image}</span>
                            </div>
                            <div className="swipe-card-body">
                                <span className="swipe-card-title">{p.name}</span>
                                <span className="swipe-card-sub">{p.category} • ⭐ {p.rating}</span>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className="swipe-card-price">₹{p.price}</span>
                                    <button className="btn-ag" style={{ width: 'auto', padding: '10px 20px', fontSize: 13 }}>
                                        {t('buy_now')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation arrows (for non-touch) */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, padding: '0 20px' }}>
                <button style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}
                    onClick={() => goTo(currentIndex - 1)} disabled={currentIndex === 0}>
                    <ChevronLeft size={20} />
                </button>
                <button style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border)', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}
                    onClick={() => goTo(currentIndex + 1)} disabled={currentIndex === displayProducts.length - 1}>
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* Dots */}
            <div className="swipe-dots">
                {displayProducts.map((_, i) => (
                    <div key={i} className={`swipe-dot ${i === currentIndex ? 'active' : ''}`} onClick={() => goTo(i)} />
                ))}
            </div>

            {/* Swipe hint */}
            <div style={{ textAlign: 'center', paddingBottom: 20 }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    ← {t('swipe_browse')} →
                </span>
            </div>

            {/* Product Detail Overlay */}
            {detail && (
                <div className="result-overlay" style={{ maxHeight: '80vh' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <h3 style={{ fontSize: 18, fontWeight: 700 }}>{detail.name}</h3>
                        <button style={{ background: 'none', color: 'var(--text-muted)', fontSize: 20 }} onClick={() => setDetail(null)}>✕</button>
                    </div>
                    <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center' }}>
                        <span style={{ fontSize: 48 }}>{detail.image}</span>
                        <div>
                            <p style={{ fontSize: 24, fontWeight: 800, fontFamily: 'Outfit', color: 'var(--primary)' }}>₹{detail.price}</p>
                            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{detail.category} • ⭐ {detail.rating}</p>
                        </div>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 16 }}>
                        {detail.description}
                    </p>
                    {detail.specs && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                            {Object.entries(detail.specs).map(([k, v]) => (
                                <span key={k} className="badge-ag green" style={{ fontSize: 10 }}>
                                    {k}: {v}
                                </span>
                            ))}
                        </div>
                    )}
                    <button className="btn-ag" onClick={() => setDetail(null)}>
                        🛒 {t('buy_now')}
                    </button>
                </div>
            )}
        </div>
    );
}

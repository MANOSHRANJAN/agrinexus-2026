import { useState } from 'react';
import { products, categories } from '../data/products';
import { Search, Star, ShoppingCart, Filter, Plus, Minus, X, ChevronRight, ArrowLeft, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Marketplace() {
    const [category, setCategory] = useState('all');
    const [search, setSearch] = useState('');
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const navigate = useNavigate();

    const filtered = products.filter(p => {
        const matchCat = category === 'all' || p.category === category;
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    const addToCart = (product) => {
        setCart(prev => {
            const exists = prev.find(i => i.id === product.id);
            if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0));
    };

    const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const cartCount = cart.reduce((s, i) => s + i.qty, 0);

    // Product Detail View
    if (selectedProduct) {
        const p = selectedProduct;
        return (
            <div className="page-content page-enter" style={{ padding: '0 16px' }}>
                <button style={styles.backBtn} onClick={() => setSelectedProduct(null)}><ArrowLeft size={20} /> Back</button>
                <div style={styles.productHero}>
                    <span style={{ fontSize: 80 }}>{p.image}</span>
                    {p.badge && <span className="badge badge-primary" style={styles.heroBadge}>{p.badge}</span>}
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{p.name}</h2>
                <div style={styles.ratingRow}>
                    <div className="stars">{[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill={s <= Math.floor(p.rating) ? '#f59e0b' : 'none'} color="#f59e0b" />)}</div>
                    <span style={{ fontSize: 13, color: '#a7c4b5' }}>{p.rating} ({p.reviews} reviews)</span>
                </div>
                <div style={styles.priceRow}>
                    <span style={{ fontSize: 28, fontWeight: 800, fontFamily: 'Outfit', color: '#22c55e' }}>₹{p.price}</span>
                    {p.originalPrice && <span className="price-old" style={{ fontSize: 16, marginLeft: 8 }}>₹{p.originalPrice}</span>}
                    <span style={{ fontSize: 12, color: '#6b8f7b', marginLeft: 4 }}>/ {p.unit}</span>
                </div>
                <p style={{ fontSize: 14, color: '#a7c4b5', lineHeight: 1.6, margin: '16px 0' }}>{p.description}</p>
                {p.specs && (
                    <div className="card" style={{ padding: 14, marginBottom: 16 }}>
                        <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Specifications</h4>
                        {Object.entries(p.specs).map(([k, v]) => (
                            <div key={k} style={styles.specRow}>
                                <span style={{ fontSize: 12, color: '#6b8f7b', textTransform: 'capitalize' }}>{k}</span>
                                <span style={{ fontSize: 13, fontWeight: 500 }}>{v}</span>
                            </div>
                        ))}
                    </div>
                )}
                <div style={styles.deliveryRow}>
                    <Truck size={16} color="#22c55e" />
                    <span style={{ fontSize: 13, color: '#a7c4b5' }}>Free delivery for orders above ₹500</span>
                </div>
                <button className="btn btn-primary btn-full btn-lg" onClick={() => { addToCart(p); setSelectedProduct(null); }} style={{ marginTop: 16, marginBottom: 20 }}>
                    <ShoppingCart size={18} /> Add to Cart – ₹{p.price}
                </button>
            </div>
        );
    }

    // Cart View
    if (showCart) {
        return (
            <div className="page-content page-enter" style={{ padding: '0 16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0' }}>
                    <h2 style={{ fontSize: 20, fontWeight: 700 }}>🛒 Cart ({cartCount})</h2>
                    <button style={{ background: 'none', color: '#a7c4b5', fontSize: 13, cursor: 'pointer' }} onClick={() => setShowCart(false)}>
                        <X size={20} />
                    </button>
                </div>
                {cart.length === 0 ? (
                    <div className="empty-state"><ShoppingCart size={48} /><p>Your cart is empty</p></div>
                ) : (
                    <>
                        {cart.map(item => (
                            <div key={item.id} className="card" style={styles.cartItem}>
                                <span style={{ fontSize: 32 }}>{item.image}</span>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: 13, fontWeight: 600 }}>{item.name}</p>
                                    <p style={{ fontSize: 12, color: '#6b8f7b' }}>₹{item.price} / {item.unit}</p>
                                </div>
                                <div style={styles.qtyControls}>
                                    <button className="btn-icon" style={styles.qtyBtn} onClick={() => removeFromCart(item.id)}><Minus size={14} /></button>
                                    <span style={{ fontWeight: 700, fontSize: 14, width: 24, textAlign: 'center' }}>{item.qty}</span>
                                    <button className="btn-icon" style={styles.qtyBtn} onClick={() => addToCart(item)}><Plus size={14} /></button>
                                </div>
                                <p style={{ fontSize: 15, fontWeight: 700, color: '#22c55e', minWidth: 60, textAlign: 'right' }}>₹{item.price * item.qty}</p>
                            </div>
                        ))}
                        <div className="card" style={{ padding: 16, marginTop: 16 }}>
                            <div style={styles.totalRow}><span>Subtotal</span><span>₹{cartTotal}</span></div>
                            <div style={styles.totalRow}><span>Delivery</span><span style={{ color: '#22c55e' }}>{cartTotal > 500 ? 'Free' : '₹40'}</span></div>
                            <div style={{ ...styles.totalRow, borderTop: '1px solid rgba(34,197,94,0.1)', paddingTop: 10, marginTop: 10 }}>
                                <span style={{ fontWeight: 700 }}>Total</span>
                                <span style={{ fontSize: 20, fontWeight: 800, fontFamily: 'Outfit', color: '#22c55e' }}>₹{cartTotal + (cartTotal > 500 ? 0 : 40)}</span>
                            </div>
                        </div>
                        <button className="btn btn-primary btn-full btn-lg" style={{ margin: '16px 0 20px' }}>
                            Checkout <ChevronRight size={18} />
                        </button>
                    </>
                )}
            </div>
        );
    }

    // Main Marketplace
    return (
        <div className="page-content page-enter" style={{ padding: '0 16px' }}>
            <div style={{ padding: '20px 0 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: 22, fontFamily: 'Outfit', fontWeight: 800 }}>🛒 Marketplace</h1>
                    <p style={{ fontSize: 13, color: '#a7c4b5' }}>AI-recommended farm inputs</p>
                </div>
                <button style={styles.cartBtn} onClick={() => setShowCart(true)}>
                    <ShoppingCart size={20} color="#f0fdf4" />
                    {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
                </button>
            </div>

            {/* Search */}
            <div style={styles.searchWrap}>
                <Search size={18} color="#6b8f7b" />
                <input style={styles.searchInput} placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>

            {/* Categories */}
            <div className="h-scroll" style={{ gap: 8, marginBottom: 16 }}>
                {categories.map(c => (
                    <button key={c.id} onClick={() => setCategory(c.id)}
                        style={{ ...styles.catChip, background: category === c.id ? '#22c55e' : 'var(--bg-card)', color: category === c.id ? '#0a0f0d' : '#a7c4b5', borderColor: category === c.id ? '#22c55e' : 'rgba(34,197,94,0.12)' }}>
                        {c.icon} {c.name}
                    </button>
                ))}
            </div>

            {/* Products Grid */}
            <div style={styles.productGrid}>
                {filtered.map(p => (
                    <div key={p.id} className="card" style={styles.productCard} onClick={() => setSelectedProduct(p)}>
                        <div style={styles.productImage}>
                            <span style={{ fontSize: 36 }}>{p.image}</span>
                            {p.badge && <span className="badge badge-primary" style={styles.badge}>{p.badge}</span>}
                        </div>
                        <h4 style={styles.productName}>{p.name}</h4>
                        <div style={styles.ratingSmall}>
                            <Star size={12} fill="#f59e0b" color="#f59e0b" />
                            <span>{p.rating}</span>
                            <span style={{ color: '#6b8f7b' }}>({p.reviews})</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
                            <div>
                                <span style={{ fontSize: 16, fontWeight: 700, color: '#22c55e', fontFamily: 'Outfit' }}>₹{p.price}</span>
                                {p.originalPrice && <span className="price-old" style={{ marginLeft: 4 }}>₹{p.originalPrice}</span>}
                            </div>
                            <button className="btn-icon" style={{ ...styles.addBtn }} onClick={(e) => { e.stopPropagation(); addToCart(p); }}>
                                <Plus size={16} color="#0a0f0d" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div style={{ height: 20 }} />
        </div>
    );
}

const styles = {
    searchWrap: {
        display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
        background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.12)',
        borderRadius: 14, marginBottom: 14,
    },
    searchInput: {
        flex: 1, background: 'none', border: 'none', color: '#f0fdf4',
        fontSize: 14, outline: 'none', fontFamily: 'Inter, sans-serif',
    },
    catChip: {
        display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px',
        borderRadius: 20, fontSize: 13, fontWeight: 500, border: '1px solid',
        cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s',
    },
    productGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 },
    productCard: { padding: 12, cursor: 'pointer', position: 'relative' },
    productImage: {
        height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(34,197,94,0.04)', borderRadius: 10, marginBottom: 10, position: 'relative',
    },
    badge: { position: 'absolute', top: 6, right: 6, fontSize: 9 },
    productName: { fontSize: 12, fontWeight: 600, lineHeight: 1.3, minHeight: 32, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' },
    ratingSmall: { display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#a7c4b5', marginTop: 4 },
    addBtn: { width: 30, height: 30, borderRadius: 8, background: '#22c55e', padding: 0 },
    cartBtn: {
        position: 'relative', width: 44, height: 44, borderRadius: 12,
        background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
    },
    cartBadge: {
        position: 'absolute', top: -4, right: -4, width: 20, height: 20, borderRadius: '50%',
        background: '#ef4444', color: '#fff', fontSize: 11, fontWeight: 700,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    // Detail
    backBtn: { display: 'flex', alignItems: 'center', gap: 6, background: 'none', color: '#a7c4b5', fontSize: 14, padding: '20px 0 12px', cursor: 'pointer' },
    productHero: {
        height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
        background: 'linear-gradient(135deg, rgba(34,197,94,0.06), rgba(34,197,94,0.02))',
        borderRadius: 20, marginBottom: 16,
    },
    heroBadge: { position: 'absolute', top: 12, right: 12 },
    ratingRow: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 },
    priceRow: { display: 'flex', alignItems: 'baseline' },
    specRow: { display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(34,197,94,0.06)' },
    deliveryRow: { display: 'flex', alignItems: 'center', gap: 8, padding: '12px 0' },
    // Cart
    cartItem: { display: 'flex', alignItems: 'center', gap: 12, padding: 14, marginBottom: 8 },
    qtyControls: { display: 'flex', alignItems: 'center', gap: 4 },
    qtyBtn: { width: 28, height: 28, borderRadius: 6, background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.15)', cursor: 'pointer', color: '#f0fdf4' },
    totalRow: { display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#a7c4b5', padding: '4px 0' },
};

import { useState } from 'react';
import { getProfile, updateProfile, assamDistricts, irrigationTypes } from '../services/farmerProfile';
import { crops, soilTypes } from '../data/agroData';
import { useNavigate } from 'react-router-dom';
import { User, MapPin, Sprout, Layers, Ruler, Droplets, Edit3, ShoppingBag, Stethoscope, Users, LogOut, ChevronRight, Settings, HelpCircle, Star } from 'lucide-react';

export default function Profile() {
    const [profile, setProfile] = useState(getProfile());
    const [editing, setEditing] = useState(false);
    const [editData, setEditData] = useState({ ...profile });
    const navigate = useNavigate();

    const save = () => {
        const updated = updateProfile(editData);
        setProfile(updated);
        setEditing(false);
    };

    const menuItems = [
        { icon: <ShoppingBag size={18} />, label: 'Purchase History', count: profile.purchases?.length || 0, color: '#f59e0b' },
        { icon: <Stethoscope size={18} />, label: 'Diagnosis History', count: profile.diagnoses?.length || 0, color: '#22c55e' },
        { icon: <Users size={18} />, label: 'Consultations', count: profile.consultations?.length || 0, color: '#3b82f6' },
        { icon: <Settings size={18} />, label: 'Settings', color: '#a7c4b5' },
        { icon: <HelpCircle size={18} />, label: 'Help & Support', color: '#8b5cf6' },
    ];

    if (editing) {
        return (
            <div className="page-content page-enter" style={{ padding: '0 16px' }}>
                <div style={{ padding: '20px 0 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: 20, fontWeight: 700 }}>Edit Profile</h2>
                    <button style={{ background: 'none', color: '#a7c4b5', fontSize: 14, cursor: 'pointer' }} onClick={() => setEditing(false)}>Cancel</button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 20 }}>
                    <div className="input-group">
                        <label>Name</label>
                        <input className="input" value={editData.name} onChange={e => setEditData(p => ({ ...p, name: e.target.value }))} />
                    </div>
                    <div className="input-group">
                        <label>Village</label>
                        <input className="input" value={editData.village} onChange={e => setEditData(p => ({ ...p, village: e.target.value }))} />
                    </div>
                    <div className="input-group">
                        <label>District</label>
                        <select className="input" value={editData.district} onChange={e => setEditData(p => ({ ...p, district: e.target.value }))}>
                            {assamDistricts.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>
                    <div className="input-group">
                        <label>Soil Type</label>
                        <select className="input" value={editData.soilType} onChange={e => setEditData(p => ({ ...p, soilType: e.target.value }))}>
                            {soilTypes.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                    <div className="input-group">
                        <label>Farm Size</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                            <input className="input" type="number" style={{ flex: 1 }} value={editData.farmSize} onChange={e => setEditData(p => ({ ...p, farmSize: Number(e.target.value) }))} />
                            <select className="input" style={{ width: 110 }} value={editData.farmUnit} onChange={e => setEditData(p => ({ ...p, farmUnit: e.target.value }))}>
                                <option value="acres">Acres</option>
                                <option value="bigha">Bigha</option>
                                <option value="hectare">Hectare</option>
                            </select>
                        </div>
                    </div>
                    <div className="input-group">
                        <label>Irrigation</label>
                        <select className="input" value={editData.irrigationType} onChange={e => setEditData(p => ({ ...p, irrigationType: e.target.value }))}>
                            {irrigationTypes.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                        </select>
                    </div>
                </div>

                <button className="btn btn-primary btn-full btn-lg" onClick={save}>Save Changes</button>
                <div style={{ height: 20 }} />
            </div>
        );
    }

    return (
        <div className="page-content page-enter" style={{ padding: '0 16px' }}>
            {/* Profile Header */}
            <div style={styles.header}>
                <div style={styles.avatarWrap}>
                    <div style={styles.avatar}>
                        <User size={32} color="#22c55e" />
                    </div>
                    <button style={styles.editBadge} onClick={() => setEditing(true)}>
                        <Edit3 size={12} color="#0a0f0d" />
                    </button>
                </div>
                <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 12 }}>{profile.name || 'Farmer'}</h2>
                <p style={{ fontSize: 13, color: '#a7c4b5' }}>
                    <MapPin size={12} /> {profile.village || ''}{profile.village ? ', ' : ''}{profile.district || 'Kamrup Metro'}, {profile.state || 'Assam'}
                </p>
                {profile.joinDate && (
                    <p style={{ fontSize: 11, color: '#6b8f7b', marginTop: 4 }}>Member since {new Date(profile.joinDate).toLocaleDateString('en', { month: 'long', year: 'numeric' })}</p>
                )}
            </div>

            {/* Farm Info */}
            <div style={styles.infoGrid}>
                <div className="card" style={styles.infoCard}>
                    <Sprout size={18} color="#22c55e" />
                    <div>
                        <p style={styles.infoLabel}>Crops</p>
                        <p style={styles.infoValue}>{(profile.crops || ['paddy']).map(c => crops.find(cr => cr.id === c)?.name || c).join(', ')}</p>
                    </div>
                </div>
                <div className="card" style={styles.infoCard}>
                    <Layers size={18} color="#3b82f6" />
                    <div>
                        <p style={styles.infoLabel}>Soil</p>
                        <p style={styles.infoValue}>{soilTypes.find(s => s.id === profile.soilType)?.name || profile.soilType || 'Loamy'}</p>
                    </div>
                </div>
                <div className="card" style={styles.infoCard}>
                    <Ruler size={18} color="#f59e0b" />
                    <div>
                        <p style={styles.infoLabel}>Farm Size</p>
                        <p style={styles.infoValue}>{profile.farmSize || 2} {profile.farmUnit || 'acres'}</p>
                    </div>
                </div>
                <div className="card" style={styles.infoCard}>
                    <Droplets size={18} color="#06b6d4" />
                    <div>
                        <p style={styles.infoLabel}>Irrigation</p>
                        <p style={styles.infoValue}>{irrigationTypes.find(t => t.id === profile.irrigationType)?.name || 'Rainfed'}</p>
                    </div>
                </div>
            </div>

            {/* Menu */}
            <div style={{ marginTop: 8 }}>
                {menuItems.map((item, i) => (
                    <div key={i} className="card" style={styles.menuItem}>
                        <div style={{ ...styles.menuIcon, color: item.color }}>{item.icon}</div>
                        <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{item.label}</span>
                        {item.count !== undefined && <span className="badge badge-primary" style={{ fontSize: 10 }}>{item.count}</span>}
                        <ChevronRight size={16} color="#6b8f7b" />
                    </div>
                ))}
            </div>

            {/* Rate & Logout */}
            <div style={{ marginTop: 16, marginBottom: 24 }}>
                <button className="btn btn-secondary btn-full" style={{ marginBottom: 8, gap: 8 }}>
                    <Star size={16} color="#f59e0b" /> Rate Agri Nexus
                </button>
                <button className="btn btn-full" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)', padding: '12px 24px', borderRadius: 12, fontWeight: 600, fontSize: 14, gap: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    onClick={() => { localStorage.clear(); navigate('/', { replace: true }); }}>
                    <LogOut size={16} /> Sign Out
                </button>
            </div>
        </div>
    );
}

const styles = {
    header: { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 0 20px' },
    avatarWrap: { position: 'relative' },
    avatar: {
        width: 80, height: 80, borderRadius: 24,
        background: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05))',
        border: '2px solid rgba(34,197,94,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    editBadge: {
        position: 'absolute', bottom: -2, right: -2, width: 28, height: 28, borderRadius: '50%',
        background: '#22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: '3px solid #0a0f0d', cursor: 'pointer',
    },
    infoGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 },
    infoCard: { display: 'flex', alignItems: 'center', gap: 10, padding: 12 },
    infoLabel: { fontSize: 10, color: '#6b8f7b', textTransform: 'uppercase', letterSpacing: 0.5 },
    infoValue: { fontSize: 13, fontWeight: 600, textTransform: 'capitalize', marginTop: 2 },
    menuItem: {
        display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
        marginBottom: 6, cursor: 'pointer',
    },
    menuIcon: { width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
};

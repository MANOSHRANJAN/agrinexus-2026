import { useState } from 'react';
import { Star, Phone, Video, MessageSquare, Calendar, Clock, ChevronRight, Check, ArrowLeft, MapPin } from 'lucide-react';

const experts = [
    { id: 1, name: 'Dr. Rajesh Sharma', specialty: 'Crop Diseases', rating: 4.9, reviews: 342, experience: '15 yrs', avatar: '👨‍⚕️', available: true, fee: 200, languages: ['Hindi', 'English'], location: 'ICAR, New Delhi' },
    { id: 2, name: 'Dr. Priya Bora', specialty: 'Soil Science', rating: 4.8, reviews: 256, experience: '12 yrs', avatar: '👩‍🔬', available: true, fee: 150, languages: ['Assamese', 'Hindi', 'English'], location: 'AAU, Jorhat' },
    { id: 3, name: 'Dr. Anil Kumar', specialty: 'Market Advisory', rating: 4.7, reviews: 198, experience: '10 yrs', avatar: '👨‍💼', available: false, fee: 250, languages: ['Hindi', 'English'], location: 'NIAM, Jaipur' },
    { id: 4, name: 'Dr. Meera Devi', specialty: 'Organic Farming', rating: 4.9, reviews: 178, experience: '18 yrs', avatar: '👩‍🌾', available: true, fee: 180, languages: ['Hindi', 'Bengali'], location: 'KVK, Nagaon' },
    { id: 5, name: 'Dr. Sanjay Patel', specialty: 'Pest Management', rating: 4.6, reviews: 234, experience: '14 yrs', avatar: '👨‍🔬', available: true, fee: 200, languages: ['Hindi', 'Gujarati', 'English'], location: 'CIPMC, Nagpur' },
    { id: 6, name: 'Dr. Ananya Das', specialty: 'Tea Cultivation', rating: 4.8, reviews: 145, experience: '20 yrs', avatar: '👩‍🏫', available: true, fee: 300, languages: ['Assamese', 'English', 'Hindi'], location: 'TRA, Jorhat' },
];

const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
const specialties = ['All', 'Crop Diseases', 'Soil Science', 'Market Advisory', 'Organic Farming', 'Pest Management', 'Tea Cultivation'];

export default function Experts() {
    const [filter, setFilter] = useState('All');
    const [selectedExpert, setSelectedExpert] = useState(null);
    const [mode, setMode] = useState('chat');
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [booked, setBooked] = useState(false);

    const filtered = filter === 'All' ? experts : experts.filter(e => e.specialty === filter);

    const dates = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return { date: d, label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en', { weekday: 'short' }), day: d.getDate(), month: d.toLocaleDateString('en', { month: 'short' }) };
    });

    // Booking confirmation
    if (booked) {
        return (
            <div className="page-content page-enter" style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
                <div style={styles.confirmIcon}>✅</div>
                <h2 style={{ fontSize: 22, fontWeight: 700, marginTop: 20 }}>Booking Confirmed!</h2>
                <p style={{ fontSize: 14, color: '#a7c4b5', textAlign: 'center', marginTop: 8 }}>
                    Your {mode} consultation with {selectedExpert?.name} has been booked.
                </p>
                <div className="card" style={{ width: '100%', padding: 16, marginTop: 24 }}>
                    <div style={styles.confRow}><span style={{ color: '#6b8f7b' }}>Expert</span><span style={{ fontWeight: 600 }}>{selectedExpert?.name}</span></div>
                    <div style={styles.confRow}><span style={{ color: '#6b8f7b' }}>Mode</span><span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{mode}</span></div>
                    <div style={styles.confRow}><span style={{ color: '#6b8f7b' }}>Date</span><span style={{ fontWeight: 600 }}>{selectedDate?.label}, {selectedDate?.month} {selectedDate?.day}</span></div>
                    <div style={styles.confRow}><span style={{ color: '#6b8f7b' }}>Time</span><span style={{ fontWeight: 600 }}>{selectedTime}</span></div>
                    <div style={styles.confRow}><span style={{ color: '#6b8f7b' }}>Fee</span><span style={{ fontWeight: 700, color: '#22c55e' }}>₹{selectedExpert?.fee}</span></div>
                </div>
                <button className="btn btn-primary btn-full btn-lg" style={{ marginTop: 24 }} onClick={() => { setBooked(false); setSelectedExpert(null); }}>
                    Back to Experts
                </button>
            </div>
        );
    }

    // Booking flow
    if (selectedExpert) {
        return (
            <div className="page-content page-enter" style={{ padding: '0 16px' }}>
                <button style={styles.backBtn} onClick={() => setSelectedExpert(null)}><ArrowLeft size={20} /> Back</button>

                {/* Expert Profile */}
                <div className="card-glossy" style={{ padding: 20, textAlign: 'center', marginBottom: 20 }}>
                    <span style={{ fontSize: 56 }}>{selectedExpert.avatar}</span>
                    <h2 style={{ fontSize: 20, fontWeight: 700, marginTop: 8 }}>{selectedExpert.name}</h2>
                    <p style={{ fontSize: 13, color: '#22c55e' }}>{selectedExpert.specialty}</p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 12 }}>
                        <div style={styles.profStat}><span style={{ fontWeight: 700 }}>{selectedExpert.rating}</span><span style={{ fontSize: 10, color: '#6b8f7b' }}>Rating</span></div>
                        <div style={styles.profStat}><span style={{ fontWeight: 700 }}>{selectedExpert.reviews}</span><span style={{ fontSize: 10, color: '#6b8f7b' }}>Reviews</span></div>
                        <div style={styles.profStat}><span style={{ fontWeight: 700 }}>{selectedExpert.experience}</span><span style={{ fontSize: 10, color: '#6b8f7b' }}>Exp</span></div>
                    </div>
                    <p style={{ fontSize: 12, color: '#6b8f7b', marginTop: 8 }}><MapPin size={12} /> {selectedExpert.location}</p>
                    <p style={{ fontSize: 12, color: '#6b8f7b' }}>🗣️ {selectedExpert.languages.join(', ')}</p>
                </div>

                {/* Mode Selection */}
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Consultation Mode</h3>
                <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                    {[
                        { id: 'chat', icon: <MessageSquare size={18} />, label: 'Chat' },
                        { id: 'call', icon: <Phone size={18} />, label: 'Call' },
                        { id: 'video', icon: <Video size={18} />, label: 'Video' },
                    ].map(m => (
                        <button key={m.id} onClick={() => setMode(m.id)}
                            style={{ ...styles.modeBtn, borderColor: mode === m.id ? '#22c55e' : 'rgba(34,197,94,0.12)', background: mode === m.id ? 'rgba(34,197,94,0.1)' : 'var(--bg-card)' }}>
                            {m.icon}
                            <span>{m.label}</span>
                        </button>
                    ))}
                </div>

                {/* Date Selection */}
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}><Calendar size={14} /> Select Date</h3>
                <div className="h-scroll" style={{ gap: 8, marginBottom: 20 }}>
                    {dates.map((d, i) => (
                        <button key={i} onClick={() => setSelectedDate(d)}
                            style={{ ...styles.dateBtn, borderColor: selectedDate === d ? '#22c55e' : 'rgba(34,197,94,0.12)', background: selectedDate === d ? 'rgba(34,197,94,0.1)' : 'var(--bg-card)' }}>
                            <span style={{ fontSize: 10, color: '#6b8f7b' }}>{d.label}</span>
                            <span style={{ fontSize: 18, fontWeight: 700 }}>{d.day}</span>
                            <span style={{ fontSize: 10, color: '#6b8f7b' }}>{d.month}</span>
                        </button>
                    ))}
                </div>

                {/* Time Selection */}
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}><Clock size={14} /> Select Time</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                    {timeSlots.map(t => (
                        <button key={t} onClick={() => setSelectedTime(t)}
                            style={{ ...styles.timeBtn, borderColor: selectedTime === t ? '#22c55e' : 'rgba(34,197,94,0.12)', background: selectedTime === t ? 'rgba(34,197,94,0.1)' : 'var(--bg-card)', color: selectedTime === t ? '#22c55e' : '#a7c4b5' }}>
                            {t}
                        </button>
                    ))}
                </div>

                {/* Fee & Book */}
                <div className="card" style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <span style={{ fontSize: 13, color: '#a7c4b5' }}>Consultation Fee</span>
                    <span style={{ fontSize: 22, fontWeight: 800, fontFamily: 'Outfit', color: '#22c55e' }}>₹{selectedExpert.fee}</span>
                </div>
                <button className="btn btn-primary btn-full btn-lg" disabled={!selectedDate || !selectedTime} onClick={() => setBooked(true)} style={{ marginBottom: 20 }}>
                    Book Consultation <ChevronRight size={18} />
                </button>
            </div>
        );
    }

    // Expert List
    return (
        <div className="page-content page-enter" style={{ padding: '0 16px' }}>
            <div style={{ padding: '20px 0 12px' }}>
                <h1 style={{ fontSize: 22, fontFamily: 'Outfit', fontWeight: 800 }}>👨‍🌾 Talk to Expert</h1>
                <p style={{ fontSize: 13, color: '#a7c4b5' }}>Live consultation with agronomists</p>
            </div>

            {/* AI Triage Card */}
            <div className="card-glossy" style={{ padding: 14, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 28 }}>🤖</span>
                <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 600 }}>Try AI First</p>
                    <p style={{ fontSize: 12, color: '#a7c4b5' }}>Get instant answers from our AI assistant</p>
                </div>
                <ChevronRight size={18} color="#22c55e" />
            </div>

            {/* Specialty Filter */}
            <div className="h-scroll" style={{ gap: 8, marginBottom: 16 }}>
                {specialties.map(s => (
                    <button key={s} onClick={() => setFilter(s)} className="chip" style={{ ...(filter === s ? { background: '#22c55e', color: '#0a0f0d', borderColor: '#22c55e' } : {}) }}>
                        {s}
                    </button>
                ))}
            </div>

            {/* Expert Cards */}
            {filtered.map(e => (
                <div key={e.id} className="card" style={styles.expertCard} onClick={() => setSelectedExpert(e)}>
                    <div style={styles.expertTop}>
                        <span style={{ fontSize: 36 }}>{e.avatar}</span>
                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: 15, fontWeight: 600 }}>{e.name}</h3>
                            <p style={{ fontSize: 12, color: '#22c55e' }}>{e.specialty}</p>
                            <p style={{ fontSize: 11, color: '#6b8f7b' }}>{e.experience} experience</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <Star size={12} fill="#f59e0b" color="#f59e0b" />
                                <span style={{ fontSize: 13, fontWeight: 600 }}>{e.rating}</span>
                            </div>
                            <span style={{ fontSize: 10, color: '#6b8f7b' }}>({e.reviews})</span>
                            <div style={{ marginTop: 4 }}>
                                <span className={`badge ${e.available ? 'badge-primary' : 'badge-danger'}`} style={{ fontSize: 9 }}>
                                    {e.available ? '● Available' : '● Busy'}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div style={styles.expertBottom}>
                        <span style={{ fontSize: 15, fontWeight: 700, color: '#f59e0b', fontFamily: 'Outfit' }}>₹{e.fee}</span>
                        <button className="btn btn-sm btn-primary" style={{ fontSize: 11 }}>
                            Book Now <ChevronRight size={14} />
                        </button>
                    </div>
                </div>
            ))}
            <div style={{ height: 20 }} />
        </div>
    );
}

const styles = {
    backBtn: { display: 'flex', alignItems: 'center', gap: 6, background: 'none', color: '#a7c4b5', fontSize: 14, padding: '20px 0 12px', cursor: 'pointer' },
    expertCard: { padding: 14, marginBottom: 10, cursor: 'pointer' },
    expertTop: { display: 'flex', gap: 12, marginBottom: 10 },
    expertBottom: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid rgba(34,197,94,0.08)' },
    profStat: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 },
    modeBtn: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '14px 8px', borderRadius: 14, border: '1.5px solid', cursor: 'pointer', color: '#f0fdf4', transition: 'all 0.2s', background: 'var(--bg-card)', fontSize: 12, fontWeight: 500 },
    dateBtn: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '10px 14px', borderRadius: 14, border: '1.5px solid', cursor: 'pointer', color: '#f0fdf4', transition: 'all 0.2s', minWidth: 60 },
    timeBtn: { padding: '8px 14px', borderRadius: 10, fontSize: 12, fontWeight: 500, border: '1px solid', cursor: 'pointer', transition: 'all 0.2s' },
    confirmIcon: { fontSize: 56, animation: 'scaleIn 0.5s ease' },
    confRow: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(34,197,94,0.06)', fontSize: 13 },
};

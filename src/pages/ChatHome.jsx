import { useState, useRef, useEffect } from 'react';
import { Send, Camera, Mic, Stethoscope, Beaker, BarChart3, Users, ShoppingCart, Wheat, X, Image } from 'lucide-react';
import { getAIResponse, getDiagnosisFromImage } from '../services/chatService';
import { useNavigate } from 'react-router-dom';

export default function ChatHome() {
    const [messages, setMessages] = useState([
        { id: 1, type: 'ai', content: "Namaskar! 🙏 I'm your **AI Crop Doctor**. I can help you with:\n\n🔍 Crop disease diagnosis\n🧪 Fertilizer recommendations\n📊 Mandi prices\n💊 Pest management\n🛒 Buy seeds & fertilizers\n👨‍🌾 Expert consultation\n\nHow can I help you today?", time: 'Now' },
    ]);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const [showActions, setShowActions] = useState(true);
    const chatEnd = useRef(null);
    const fileRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        chatEnd.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, typing]);

    const sendMessage = async (text) => {
        if (!text.trim()) return;
        const userMsg = { id: Date.now(), type: 'user', content: text, time: 'Now' };
        setMessages(p => [...p, userMsg]);
        setInput('');
        setShowActions(false);
        setTyping(true);

        const response = await getAIResponse(text);
        setTyping(false);

        if (response.type === 'disease') {
            const d = response.data;
            setMessages(p => [...p, {
                id: Date.now(), type: 'ai', time: 'Now',
                content: `🔬 **Diagnosis: ${d.diagnosis}**\n\n📊 Confidence: ${d.confidence}%\n⚠️ Severity: ${d.severity}\n\n${d.description}\n\n💊 **Treatment:**\n${d.treatment.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\n⏱️ Recovery: ${d.recovery}`,
                actions: d.products ? d.products.map(p => ({
                    label: `Buy ${p.name} - ₹${p.price}`,
                    icon: '🛒',
                    action: () => navigate('/market'),
                })) : [],
            }]);
        } else if (response.type === 'greeting') {
            setMessages(p => [...p, { id: Date.now(), type: 'ai', content: response.data, time: 'Now' }]);
        } else {
            setMessages(p => [...p, { id: Date.now(), type: 'ai', content: response.data, time: 'Now' }]);
        }
    };

    const handleImage = async () => {
        const userMsg = { id: Date.now(), type: 'user', content: '📸 [Image uploaded for diagnosis]', time: 'Now', isImage: true };
        setMessages(p => [...p, userMsg]);
        setShowActions(false);
        setTyping(true);

        const response = await getDiagnosisFromImage();
        setTyping(false);
        const d = response.data;
        setMessages(p => [...p, {
            id: Date.now(), type: 'ai', time: 'Now',
            content: `🔬 **Image Analysis Complete**\n\n**Diagnosis: ${d.diagnosis}**\n📊 Confidence: ${d.confidence}%\n⚠️ Severity: ${d.severity}\n\n${d.description}\n\n💊 **Treatment:**\n${d.treatment.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\n⏱️ Recovery: ${d.recovery}`,
            actions: d.products ? d.products.map(p => ({
                label: `Buy ${p.name} - ₹${p.price}`,
                icon: '🛒',
                action: () => navigate('/market'),
            })) : [],
        }]);
    };

    const quickActions = [
        { label: 'Diagnose Crop', icon: <Stethoscope size={18} />, msg: 'I want to diagnose my crop disease' },
        { label: 'Fertilizer', icon: <Beaker size={18} />, msg: 'What fertilizer should I use for my paddy?' },
        { label: 'Mandi Prices', icon: <BarChart3 size={18} />, msg: 'Show me today\'s mandi prices' },
        { label: 'Expert', icon: <Users size={18} />, msg: 'I want to talk to an expert' },
        { label: 'Buy Inputs', icon: <ShoppingCart size={18} />, msg: 'I want to buy seeds and fertilizers' },
        { label: 'Sell Crop', icon: <Wheat size={18} />, msg: 'I want to sell my crop' },
    ];

    const formatContent = (text) => {
        return text.split('\n').map((line, i) => {
            let processed = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            return <p key={i} style={{ margin: line === '' ? 4 : 0, minHeight: line === '' ? 4 : 'auto' }} dangerouslySetInnerHTML={{ __html: processed }} />;
        });
    };

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.headerLeft}>
                    <div style={styles.avatar}>🤖</div>
                    <div>
                        <h3 style={{ fontSize: 16, fontWeight: 700 }}>AI Crop Doctor</h3>
                        <p style={styles.online}><span style={styles.onlineDot} /> Online</p>
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div style={styles.messages}>
                {messages.map(m => (
                    <div key={m.id} style={{ ...styles.msgRow, justifyContent: m.type === 'user' ? 'flex-end' : 'flex-start' }}>
                        <div style={m.type === 'user' ? styles.userBubble : styles.aiBubble}>
                            <div style={styles.msgContent}>{formatContent(m.content)}</div>
                            {m.actions && m.actions.length > 0 && (
                                <div style={styles.actionBtns}>
                                    {m.actions.map((a, i) => (
                                        <button key={i} className="btn btn-sm btn-outline" style={{ fontSize: 11, gap: 4 }} onClick={a.action}>
                                            {a.icon} {a.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                            <span style={styles.msgTime}>{m.time}</span>
                        </div>
                    </div>
                ))}

                {typing && (
                    <div style={styles.msgRow}>
                        <div style={styles.aiBubble}>
                            <div style={styles.typingDots}>
                                <span style={{ ...styles.typDot, animationDelay: '0s' }} />
                                <span style={{ ...styles.typDot, animationDelay: '0.2s' }} />
                                <span style={{ ...styles.typDot, animationDelay: '0.4s' }} />
                            </div>
                        </div>
                    </div>
                )}

                <div ref={chatEnd} />
            </div>

            {/* Quick Actions */}
            {showActions && (
                <div style={styles.quickWrap}>
                    <div className="h-scroll" style={{ padding: '0 16px' }}>
                        {quickActions.map(a => (
                            <button key={a.label} className="btn btn-sm btn-secondary" style={styles.quickBtn} onClick={() => sendMessage(a.msg)}>
                                {a.icon}
                                <span>{a.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Input */}
            <div style={styles.inputBar}>
                <button style={styles.mediaBtn} onClick={() => fileRef.current?.click()}>
                    <Camera size={20} color="#22c55e" />
                </button>
                <input
                    type="file"
                    accept="image/*"
                    ref={fileRef}
                    style={{ display: 'none' }}
                    onChange={handleImage}
                />
                <input
                    style={styles.textInput}
                    placeholder="Ask about your crops..."
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                />
                <button
                    style={{ ...styles.sendBtn, opacity: input.trim() ? 1 : 0.4 }}
                    onClick={() => sendMessage(input)}
                    disabled={!input.trim()}
                >
                    <Send size={18} color="#0a0f0d" />
                </button>
            </div>
        </div>
    );
}

const styles = {
    container: { display: 'flex', flexDirection: 'column', height: 'calc(100vh - 70px)', background: 'var(--bg-primary)' },
    header: {
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '14px 16px', borderBottom: '1px solid rgba(34,197,94,0.1)',
        background: 'rgba(10,15,13,0.95)', backdropFilter: 'blur(10px)',
    },
    headerLeft: { display: 'flex', alignItems: 'center', gap: 12 },
    avatar: { width: 40, height: 40, borderRadius: 12, background: 'rgba(34,197,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 },
    online: { fontSize: 12, color: '#22c55e', display: 'flex', alignItems: 'center', gap: 4 },
    onlineDot: { width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' },
    messages: { flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 },
    msgRow: { display: 'flex' },
    userBubble: {
        maxWidth: '80%', padding: '10px 14px', borderRadius: '16px 16px 4px 16px',
        background: 'linear-gradient(135deg, #22c55e, #16a34a)', color: '#0a0f0d',
        fontSize: 14, lineHeight: 1.5,
    },
    aiBubble: {
        maxWidth: '85%', padding: '10px 14px', borderRadius: '16px 16px 16px 4px',
        background: 'rgba(26,36,32,0.9)', border: '1px solid rgba(34,197,94,0.1)',
        color: '#f0fdf4', fontSize: 14, lineHeight: 1.5,
    },
    msgContent: { wordBreak: 'break-word' },
    msgTime: { display: 'block', fontSize: 10, color: 'rgba(167,196,181,0.6)', marginTop: 4, textAlign: 'right' },
    actionBtns: { display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 },
    typingDots: { display: 'flex', gap: 4, padding: '4px 0' },
    typDot: { width: 8, height: 8, borderRadius: '50%', background: '#22c55e', animation: 'typing 1.4s infinite', display: 'inline-block' },
    quickWrap: { padding: '8px 0', borderTop: '1px solid rgba(34,197,94,0.08)' },
    quickBtn: { display: 'flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap', borderRadius: 20, fontSize: 12 },
    inputBar: {
        display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px',
        borderTop: '1px solid rgba(34,197,94,0.1)',
        background: 'rgba(10,15,13,0.95)', backdropFilter: 'blur(10px)',
    },
    mediaBtn: { width: 40, height: 40, borderRadius: 12, background: 'rgba(34,197,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none' },
    textInput: {
        flex: 1, padding: '10px 14px', borderRadius: 20, fontSize: 14,
        background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.12)',
        color: '#f0fdf4', outline: 'none', fontFamily: 'Inter, sans-serif',
    },
    sendBtn: {
        width: 40, height: 40, borderRadius: '50%',
        background: 'linear-gradient(135deg, #22c55e, #16a34a)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', border: 'none', transition: 'opacity 0.2s',
    },
};

import { useState, useRef } from 'react';
import { ArrowLeft, Mic, Send, History, X } from 'lucide-react';
import { t } from '../services/i18n';
import { getAIResponse } from '../services/chatService';

export default function AIChat({ onClose, onNavigate, closing }) {
    const [showHistory, setShowHistory] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [currentAdvice, setCurrentAdvice] = useState(null);
    const [listening, setListening] = useState(false);
    const [typing, setTyping] = useState(false);
    const inputRef = useRef(null);

    const sendMessage = async (text) => {
        if (!text.trim()) return;
        const userMsg = { role: 'user', text: text.trim() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setTyping(true);

        const response = await getAIResponse(text.trim());
        setTyping(false);

        let aiText = '';
        if (response.type === 'disease') {
            aiText = `🩺 ${response.data.disease}\n\n${t('confidence')}: ${response.data.confidence}\n\n${t('treatment')}:\n${response.data.treatment.map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
        } else if (response.type === 'fertilizer') {
            aiText = response.data.text;
        } else {
            aiText = response.data?.text || response.data?.greeting || 'I can help you with crop health, fertilizers, and market prices.';
        }

        setCurrentAdvice(aiText);
        setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    };

    const handleSubmit = (e) => {
        e?.preventDefault?.();
        sendMessage(input);
    };

    const toggleMic = () => {
        setListening(!listening);
        if (!listening) {
            setTimeout(() => {
                setListening(false);
                sendMessage('My paddy leaves are turning yellow');
            }, 2000);
        }
    };

    return (
        <div className={`overlay-screen ${closing ? 'closing' : ''}`}>
            {/* Top bar */}
            <div className="overlay-topbar">
                <button className="overlay-back" onClick={onClose}>
                    <ArrowLeft size={20} /> {t('back')}
                </button>
                <span className="overlay-title">{t('ai_chat')}</span>
                <button style={{ background: 'none', color: 'var(--text-secondary)', padding: 6 }}
                    onClick={() => setShowHistory(!showHistory)}>
                    <History size={20} />
                </button>
            </div>

            {/* Main Voice-first area */}
            <div className="overlay-body" style={{ alignItems: 'center', justifyContent: 'center', gap: 20 }}>
                {/* AI Avatar */}
                <div className="gw-avatar-ring" style={{ width: 90, height: 90 }}>
                    <span style={{ fontSize: 44 }}>🤖</span>
                </div>

                {/* Current Advice */}
                <div style={{
                    padding: 16, borderRadius: 'var(--radius-lg)', background: 'var(--bg-card)',
                    border: '1px solid var(--border)', width: '100%', minHeight: 80,
                    fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-line',
                    textAlign: 'center', maxHeight: 200, overflow: 'hidden'
                }}>
                    {typing ? (
                        <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Thinking...</span>
                    ) : currentAdvice ? (
                        currentAdvice
                    ) : (
                        <span style={{ color: 'var(--text-muted)' }}>{t('tap_to_speak')}</span>
                    )}
                </div>

                {/* Mic Button */}
                <button className={`mic-btn-large ${listening ? 'active' : ''}`} onClick={toggleMic}>
                    <Mic size={32} />
                </button>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {listening ? t('listening') : t('tap_to_speak')}
                </p>

                {/* Text input row */}
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, width: '100%' }}>
                    <input
                        ref={inputRef}
                        className="input-ag"
                        placeholder="Type a question..."
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        style={{ flex: 1 }}
                    />
                    <button type="submit" className="btn-ag" style={{ width: 48, padding: 0, borderRadius: 'var(--radius-md)' }}>
                        <Send size={18} />
                    </button>
                </form>
            </div>

            {/* Bottom Actions */}
            <div className="overlay-footer" style={{ display: 'flex', gap: 8 }}>
                <button className="action-btn-big" style={{ flex: 1, padding: 14 }} onClick={() => onNavigate('crop_doctor')}>
                    <span className="icon">🩺</span>
                    <span style={{ fontSize: 11 }}>{t('diagnose')}</span>
                </button>
                <button className="action-btn-big" style={{ flex: 1, padding: 14 }} onClick={() => onNavigate('agrox')}>
                    <span className="icon">🧪</span>
                    <span style={{ fontSize: 11 }}>{t('fertilizer_plan')}</span>
                </button>
                <button className="action-btn-big" style={{ flex: 1, padding: 14 }} onClick={() => onNavigate('marketplace')}>
                    <span className="icon">🛒</span>
                    <span style={{ fontSize: 11 }}>{t('buy_inputs')}</span>
                </button>
            </div>

            {/* History Overlay */}
            {showHistory && (
                <div className="chat-history-overlay">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
                        <span style={{ fontWeight: 700, fontSize: 16 }}>Chat History</span>
                        <button style={{ background: 'none', color: 'var(--text-secondary)' }} onClick={() => setShowHistory(false)}>
                            <X size={20} />
                        </button>
                    </div>
                    <div className="chat-messages">
                        {messages.length === 0 && (
                            <p style={{ textAlign: 'center', color: 'var(--text-muted)', paddingTop: 40 }}>No messages yet</p>
                        )}
                        {messages.map((m, i) => (
                            <div key={i} className={`chat-bubble ${m.role}`} style={{ whiteSpace: 'pre-line' }}>
                                {m.text}
                            </div>
                        ))}
                        {typing && (
                            <div className="chat-bubble ai" style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                Thinking...
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

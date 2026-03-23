import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Image as ImageIcon, Mic, Square, Volume2 } from 'lucide-react';
import { t, getLang } from '../services/i18n';
import { diagnosisData, multilingual, agroxSuggestions } from '../data/appData';

const QUESTIONS = [
    { key: 'crop', text: 'What crop is this?', options: ['Rice', 'Wheat', 'Tomato', 'Potato'] },
    { key: 'land', text: 'How much land?', options: ['1 Bigha', '2 Bighas', '1 Acre', '2+ Acres'] },
    { key: 'age', text: 'Crop age?', options: ['1-2 Weeks', '1 Month', '2 Months', 'Mature'] },
    { key: 'district', text: 'District location?', options: ['Kamrup', 'Nagaon', 'Goalpara', 'Other'] },
    { key: 'problem', text: 'Problem noticed?', options: ['Spots', 'Yellowing', 'Insects', 'Slow Growth'] },
];

export default function AgroXChat({ lang }) {
    const l = getLang();
    const [messages, setMessages] = useState([
        {
            role: 'ai',
            text: `👋 I'm AgroX, your smart farming assistant. Ask me about crops, diseases, or fertilizers!`,
            actions: agroxSuggestions.slice(0, 2),
        }
    ]);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [streamedText, setStreamedText] = useState("");

    // Smart Prompt State
    const [questionStage, setQuestionStage] = useState(-1);
    const [farmerData, setFarmerData] = useState({});

    const bottomRef = useRef(null);
    const fileInputRef = useRef(null);
    const recognitionRef = useRef(null);
    const synthesisRef = useRef(window.speechSynthesis);

    // Initialize Speech Recognition
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = true;

            recognitionRef.current.onresult = (event) => {
                let interimTranscript = '';
                let finalTranscript = '';

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }

                if (finalTranscript) {
                    setInput(prev => prev + ' ' + finalTranscript.trim());
                } else if (interimTranscript) {
                    // Could show interim, but modifying input directly can be jumpy.
                }
            };

            recognitionRef.current.onerror = (e) => {
                console.error('Speech recognition error', e.error);
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        }

        return () => {
            if (recognitionRef.current) recognitionRef.current.abort();
            synthesisRef.current.cancel();
        };
    }, []);

    const toggleListening = () => {
        if (isListening) {
            recognitionRef.current?.stop();
            setIsListening(false);
        } else {
            setInput(''); // Clear input for new speech
            try {
                recognitionRef.current?.start();
                setIsListening(true);
            } catch (e) {
                console.error("Mic start err:", e);
                // In case it's already started
                recognitionRef.current?.stop();
                setTimeout(() => recognitionRef.current?.start(), 100);
            }
        }
    };

    const speakText = (text) => {
        if (!text) return;
        synthesisRef.current.cancel(); // Stop playing

        const utterance = new SpeechSynthesisUtterance(text.replace(/[\*\#]/g, ''));
        utterance.rate = 1.05; // Slightly faster, natural
        utterance.pitch = 1.0;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        synthesisRef.current.speak(utterance);
    };

    const stopSpeaking = () => {
        synthesisRef.current.cancel();
        setIsSpeaking(false);
    };

    // ChatGPT-like typewriter effect for individual messages
    const simulateStream = useCallback((fullText, actions = [], isVoiceResponse = false) => {
        setStreamedText("");
        setTyping(false); // Remove bubble

        // Add a placeholder message that we will update
        const msgId = Date.now();
        setMessages(prev => [...prev, { id: msgId, role: 'ai', text: "", actions: [] }]);

        if (isVoiceResponse) {
            speakText(fullText);
        }

        let i = 0;
        const chunkSize = Math.max(1, Math.floor(fullText.length / 40)); // Dynamic speed based on length

        const interval = setInterval(() => {
            const chunk = fullText.slice(0, i + chunkSize);
            i += chunkSize;

            setMessages(prev => prev.map(m =>
                m.id === msgId ? { ...m, text: chunk } : m
            ));

            if (i >= fullText.length) {
                clearInterval(interval);
                // Set final actions once text is done streaming
                setMessages(prev => prev.map(m =>
                    m.id === msgId ? { ...m, text: fullText, actions } : m
                ));
            }
        }, 30);
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, typing]);

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            const imageData = reader.result;
            setMessages(prev => [...prev, { role: 'user', image: imageData }]);
            setTyping(true);

            setTimeout(() => {
                setTyping(false);
                setQuestionStage(0);
                setMessages(prev => [...prev, {
                    role: 'ai',
                    text: `📷 Image received! To provide the best diagnosis, let's gather some details.\n\n${QUESTIONS[0].text}`,
                    actions: QUESTIONS[0].options
                }]);
            }, 1000);
        };
        reader.readAsDataURL(file);
    };

    const sendMessage = (text) => {
        if (!text.trim()) return;
        const userMsg = { role: 'user', text: text.trim() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setTyping(true);

        setTimeout(() => {
            setTyping(false);

            if (questionStage >= 0 && questionStage < QUESTIONS.length) {
                // Handling Questionnaire Answers
                const currQ = QUESTIONS[questionStage];
                const newData = { ...farmerData, [currQ.key]: text };
                setFarmerData(newData);

                const nextStage = questionStage + 1;

                if (nextStage < QUESTIONS.length) {
                    simulateStream(QUESTIONS[nextStage].text, QUESTIONS[nextStage].options);
                    setQuestionStage(nextStage);
                } else {
                    setQuestionStage(-1);
                    const ml = multilingual[l] || multilingual.en;
                    const d = diagnosisData;
                    const aiText = `Thank you! Based on your image and data:\n🌾 **Crop:** ${newData.crop}\n📍 **Location:** ${newData.district}\n⚠️ **Issue:** ${newData.problem}\n\n🦠 Detected **${ml.disease}** (${Math.round(d.disease.confidence * 100)}% confidence).\n\n💊 **Advice:** ${ml.advice}\n\nIs this helpful?`;
                    simulateStream(aiText, ['👍 Yes, thanks!', '👎 No']);
                }
            } else {
                // General Chat
                fetch('http://localhost:8000/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        message: text,
                        farmer_context: {
                            crop: farmerData.crop || null,
                            district: farmerData.district || null,
                            growth_stage: farmerData.age || null
                        },
                        history: messages.filter(m => !m.image).slice(-4)
                    }) // Avoid sending image base64 in history to save payload
                })
                    .then(res => res.json())
                    .then(data => {
                        // Check if it should be spoken (if user used mic to talk)
                        simulateStream(data.reply || "Sorry, I couldn't process that.", data.actions || [], isListening);
                    })
                    .catch(err => {
                        console.error("Chat API Error:", err);
                        simulateStream("Network error connecting to AgroX brain. Please try again.", []);
                    });
            }

        }, 1000);
    };

    const handleSubmit = (e) => {
        e?.preventDefault?.();
        sendMessage(input);
    };

    const handleAction = (action) => {
        sendMessage(action);
    };

    return (
        <div className="screen" style={{ display: 'flex', flexDirection: 'column' }}>
            {/* Chat messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '8px 20px 16px' }}>
                <div className="chat-container">
                    {messages.map((m, i) => (
                        <div key={i}>
                            <div className={`chat-bubble ${m.role === 'user' ? 'user' : 'ai'}`}>
                                {m.image && (
                                    <img src={m.image} alt="Uploaded" style={{ width: '100%', borderRadius: 8, marginBottom: 8, maxHeight: 160, objectFit: 'cover' }} />
                                )}
                                {m.text && m.text.split('\n').map((line, j) => (
                                    <span key={j}>
                                        {line.replace(/\*\*(.*?)\*\*/g, '$1')}
                                        {j < m.text.split('\n').length - 1 && <br />}
                                    </span>
                                ))}
                            </div>
                            {m.actions && m.actions.length > 0 && (
                                <div className="chat-actions" style={{ marginLeft: m.role === 'ai' ? 0 : 'auto' }}>
                                    {m.actions.map((a, j) => (
                                        <button key={j} className="chat-action-btn" onClick={() => handleAction(a)}>{a}</button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    {typing && (
                        <div className="chat-bubble ai" style={{ color: 'var(--text-caption)' }}>
                            <span style={{ display: 'inline-flex', gap: 4 }}>
                                <span style={{ animation: 'bubbleIn 0.6s ease infinite' }}>●</span>
                                <span style={{ animation: 'bubbleIn 0.6s ease 0.2s infinite' }}>●</span>
                                <span style={{ animation: 'bubbleIn 0.6s ease 0.4s infinite' }}>●</span>
                            </span>
                        </div>
                    )}
                    <div ref={bottomRef} />
                </div>
            </div>

            {/* Input */}
            <div style={{ padding: '12px 20px 16px', borderTop: '1px solid var(--divider)', background: 'var(--bg-card)', flexShrink: 0 }}>
                {isSpeaking && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '8px 12px', background: 'var(--bg-secondary)', borderRadius: 20, marginBottom: 12, width: 'fit-content', margin: '0 auto 12px auto' }}>
                        <Volume2 size={16} color="var(--primary)" className="pulse-anim" />
                        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Speaking...</span>
                        <button onClick={stopSpeaking} style={{ background: 'none', border: 'none', padding: 4, cursor: 'pointer', display: 'flex' }}>
                            <Square size={14} color="var(--text-caption)" fill="var(--text-caption)" />
                        </button>
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        onChange={handleImageUpload}
                    />
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        style={{
                            width: 44, height: 44, borderRadius: '50%',
                            background: 'transparent', color: 'var(--text-secondary)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            border: '1px solid var(--divider)', cursor: 'pointer', flexShrink: 0
                        }}
                    >
                        <ImageIcon size={20} />
                    </button>

                    <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', background: 'var(--bg-secondary)', borderRadius: 24, padding: '4px 8px 4px 16px' }}>
                        <input
                            placeholder="Ask AgroX or tap mic..."
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            style={{
                                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                                padding: '8px 0', fontSize: 15, color: 'var(--text-primary)'
                            }}
                        />
                        <button
                            type="button"
                            onClick={toggleListening}
                            style={{
                                width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                                background: isListening ? 'rgba(255, 59, 48, 0.1)' : 'transparent',
                                color: isListening ? 'var(--severity-high)' : 'var(--text-caption)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                border: 'none', cursor: 'pointer', transition: 'all 0.2s'
                            }}
                        >
                            {isListening ? (
                                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <div style={{ position: 'absolute', width: 24, height: 24, borderRadius: '50%', background: 'var(--severity-high)', opacity: 0.2, animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite' }} />
                                    <Square size={16} fill="currentColor" />
                                </div>
                            ) : (
                                <Mic size={18} />
                            )}
                        </button>
                    </div>

                    <button type="submit" disabled={!input.trim() && !isListening} style={{
                        width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                        background: input.trim() ? 'var(--primary)' : 'var(--bg-secondary)',
                        color: input.trim() ? 'white' : 'var(--text-caption)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.2s', border: 'none', cursor: input.trim() ? 'pointer' : 'default',
                        opacity: input.trim() ? 1 : 0.6
                    }}>
                        <Send size={18} style={{ transform: input.trim() ? 'translateX(2px)' : 'none', transition: 'transform 0.2s' }} />
                    </button>
                </form>
            </div>
        </div>
    );
}

import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import './AIAssistant.css';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', text: 'Halo! Saya asisten AI Nawista milikmu. Saya siap membantu kamu belajar 200+ Knowledge Objects seputar mesin otomotif dan kelistrikan. Ada yang ingin ditanyakan atau dipelajari hari ini?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Mock AI Response - Replace with actual Gemini/OpenAI API call later
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'assistant',
        text: `Menarik! Untuk pertanyaan seputar "${userMessage.text}", prinsip kerjanya melibatkan konversi energi termal menjadi energi mekanis. Kamu bisa melihat simulasi 3D-nya di bagian "Automotive Engine" untuk melihat komponen seperti Cylinder Head dan Piston secara langsung.`
      }]);
    }, 1500);
  };

  return (
    <div className="ai-assistant-container glass-panel">
      <div className="ai-header">
        <div className="ai-title">
          <Sparkles className="sparkle-icon" size={20} />
          <h2>Nawista AI Tutor</h2>
        </div>
        <div className="status-indicator">
          <span className="dot online"></span>
          <span className="status-text">Ready to Help</span>
        </div>
      </div>

      <div className="chat-area">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-wrapper ${msg.role}`}>
            <div className="avatar-icon">
              {msg.role === 'assistant' ? <Bot size={18} /> : <User size={18} />}
            </div>
            <div className="message-bubble">
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message-wrapper assistant">
            <div className="avatar-icon"><Bot size={18} /></div>
            <div className="message-bubble typing-indicator">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="input-area" onSubmit={handleSend}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tanyakan konsep, cara kerja parts, atau troubleshooting..."
          className="glass-input"
        />
        <button type="submit" className="send-btn" disabled={!input.trim()}>
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default AIAssistant;

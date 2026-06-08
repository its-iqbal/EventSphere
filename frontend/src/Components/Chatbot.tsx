import ReactMarkdown from 'react-markdown';
import React, { useState, useEffect, useRef } from 'react';

const G = { bg: '#07070F', card: '#12121A', text: '#FFFFFF', muted: 'rgba(255,255,255,0.6)', border: 'rgba(255,255,255,0.1)', accent: '#FF5722' };

interface ChatRequestPayload {
  prompt: string;
  role?: string;
  userId?: string | null;
}

interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
}

// 1. Define the structural shape of your User object
interface UserProps {
  _id: string;
  role: 'admin' | 'exhibitor' | 'attendee';
  name: string;
  email: string;
}

// 2. Accept the user prop inside ChatbotProps
interface ChatbotProps {
  user: UserProps | null;
}

const Chatbot: React.FC<ChatbotProps> = ({ user }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [input, setInput] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'ai', content: 'Hi! I am the EventSphere AI Assistant. How can I help you today?' }
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  useEffect(() => { scrollToBottom(); }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    // 1. Instantly show the user's message
    const userMessage: ChatMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // 2. Format the strict payload expected by your backend
    const payload: ChatRequestPayload = { 
      prompt: userMessage.content,
      role: user?.role || 'attendee',
      userId: user?._id || null
    };

    try {
      // Send via Vite proxy — avoids hardcoded ports and CORS issues
      const response = await fetch("/api/ai/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      // Try to parse JSON regardless of status
      const data = await response.json();

      if (!response.ok) {
        // Show the actual error detail from the server
        const errText = data.error || data.detail || `Server error ${response.status}`;
        setMessages((prev) => [...prev, { role: 'ai', content: `⚠️ ${errText}` }]);
        return;
      }

      // Display Llama 3's reply
      const aiResponse: ChatMessage = { 
        role: 'ai', 
        content: data.reply || "Sorry, I didn't receive a valid response." 
      };
      setMessages((prev) => [...prev, aiResponse]);

    } catch (error) {
      console.error("Failed to fetch AI response", error);
      setMessages((prev) => [...prev, { 
        role: 'ai', 
        content: "⚠️ Could not reach the AI service. Make sure the backend and Python server are running." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  // If closed, render a sleek floating button
  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        style={{
          width: '50px', height: '50px', borderRadius: '50%',
          background: G.accent, color: '#fff', border: 'none',
          boxShadow: `0 4px 15px ${G.accent}60`, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px',
          transition: 'transform 0.2s ease', zIndex: 1000
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        💬
      </button>
    );
  }

  // If open, render the chat window
  return (
    <div style={{ 
      width: '320px', height: '450px', 
      background: G.card, 
      border: `1px solid ${G.border}`, 
      borderRadius: '16px', 
      boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
      fontFamily: "'Plus Jakarta Sans', sans-serif", zIndex: 1000
    }}>
      {/* Header */}
      <div style={{ 
        padding: '12px 16px', background: 'rgba(255,255,255,0.03)', 
        borderBottom: `1px solid ${G.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: G.accent }}></div>
          <span style={{ color: G.text, fontWeight: 700, fontSize: '14px' }}>AI Assistant</span>
        </div>
        <button onClick={() => setIsOpen(false)} style={{ background: 'transparent', border: 'none', color: G.muted, cursor: 'pointer', fontSize: '18px' }}>&times;</button>
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{
              maxWidth: '85%', padding: '10px 14px', borderRadius: '12px', fontSize: '13px', lineHeight: '1.4',
              background: msg.role === 'user' ? G.accent : 'rgba(255,255,255,0.05)',
              color: msg.role === 'user' ? '#fff' : G.text,
              borderBottomRightRadius: msg.role === 'user' ? '4px' : '12px',
              borderBottomLeftRadius: msg.role === 'ai' ? '4px' : '12px',
            }}>
              <ReactMarkdown>
                {msg.content}
              </ReactMarkdown>
            </div>
          </div>
        ))}
        
        {/* Loading Indicator */}
        {isLoading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{
              background: 'rgba(255,255,255,0.05)', padding: '10px 14px', borderRadius: '12px',
              borderBottomLeftRadius: '4px', display: 'flex', gap: '4px', alignItems: 'center'
            }}>
              <div style={{ width: '6px', height: '6px', background: G.muted, borderRadius: '50%', animation: 'pulse 1s infinite' }} />
              <div style={{ width: '6px', height: '6px', background: G.muted, borderRadius: '50%', animation: 'pulse 1s infinite 0.2s' }} />
              <div style={{ width: '6px', height: '6px', background: G.muted, borderRadius: '50%', animation: 'pulse 1s infinite 0.4s' }} />
              <style>{`@keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }`}</style>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div style={{ padding: '12px', borderTop: `1px solid ${G.border}`, background: 'rgba(0,0,0,0.2)', display: 'flex', gap: '8px' }}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about events..."
          disabled={isLoading}
          style={{ 
            flex: 1, padding: '10px 12px', borderRadius: '8px', 
            border: `1px solid ${G.border}`, background: 'rgba(255,255,255,0.05)',
            color: G.text, fontSize: '13px', outline: 'none'
          }}
        />
        <button 
          onClick={handleSend} 
          disabled={isLoading || !input.trim()} 
          style={{ 
            padding: '10px', borderRadius: '8px', background: G.accent, 
            color: '#fff', border: 'none', cursor: isLoading || !input.trim() ? 'not-allowed' : 'pointer',
            opacity: isLoading || !input.trim() ? 0.5 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
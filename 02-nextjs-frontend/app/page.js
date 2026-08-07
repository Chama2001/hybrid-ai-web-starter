'use client'; // Required for Next.js App Router when using React state

import { useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    // 1. Add user's message to the UI
    const newHistory = [...chatHistory, { role: 'user', content: message }];
    setChatHistory(newHistory);
    setMessage('');
    setIsLoading(true);

    try {
      // 2. Send the message to our Flask Backend (running on Port 5000)
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message }),
      });

      const data = await response.json();

      // 3. Add AI's reply to the UI
      if (data.reply) {
        setChatHistory([...newHistory, { role: 'bot', content: data.reply }]);
      } else {
        setChatHistory([...newHistory, { role: 'bot', content: "Error: " + data.error }]);
      }
    } catch (error) {
      setChatHistory([...newHistory, { role: 'bot', content: "Error: Could not connect to the Backend API." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h2>🤖 Hybrid AI Web Starter</h2>
      <p style={{ color: '#666' }}>A seamless integration of Next.js and Flask.</p>
      
      {/* Chat History Container */}
      <div style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '20px', height: '400px', overflowY: 'scroll', marginBottom: '15px', backgroundColor: '#fafafa' }}>
        {chatHistory.length === 0 && <p style={{ textAlign: 'center', color: '#999', marginTop: '150px' }}>Send a message to start testing the connection!</p>}
        
        {chatHistory.map((chat, index) => (
          <div key={index} style={{ textAlign: chat.role === 'user' ? 'right' : 'left', margin: '15px 0' }}>
            <span style={{ 
              background: chat.role === 'user' ? '#007bff' : '#e9ecef', 
              color: chat.role === 'user' ? 'white' : 'black', 
              padding: '12px 16px', 
              borderRadius: '15px', 
              display: 'inline-block',
              maxWidth: '80%'
            }}>
              {chat.content}
            </span>
          </div>
        ))}
        {isLoading && <p style={{ color: '#666', fontStyle: 'italic' }}>Backend is processing...</p>}
      </div>

      {/* Input Area */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          value={message} 
          onChange={(e) => setMessage(e.target.value)} 
          placeholder="Type your message here..." 
          style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button 
          onClick={sendMessage} 
          disabled={isLoading} 
          style={{ padding: '12px 24px', backgroundColor: '#000', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

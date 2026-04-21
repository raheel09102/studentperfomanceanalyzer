import React, { useState, useRef, useEffect } from 'react';

const ChatbotWidget = () => {
  const API_KEY = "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";
  const MODEL = "deepseek/deepseek-chat-v3-0324:free";
  const API_URL = "https://openrouter.ai/api/v1/chat/completions";

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
    setError(null); // Clear any errors when toggling chat
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    setError(null); // Clear any errors when typing
  };

  const handleSendMessage = async () => {
    const message = inputValue.trim();
    if (!message) return;

    // Add user message to chat
    const newMessages = [...messages, { role: 'user', content: message }];
    setMessages(newMessages);
    setInputValue('');
    setIsTyping(true);
    setError(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "HTTP-Referer": window.location.href,
          "X-Title": "Student Assistant",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          "model": MODEL,
          "messages": newMessages.map(msg => ({
            role: msg.role === 'bot' ? 'assistant' : msg.role,
            content: msg.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.choices?.[0]?.message) {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: data.choices[0].message.content 
        }]);
      } else {
        throw new Error("Unexpected API response format");
      }
    } catch (error) {
      console.error("API Error:", error);
      setError(error.message);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I apologize, but I encountered an error. Please try again.",
        error: true 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="chatbot-widget">
      {/* Chat Icon */}
      <div 
        className="chat-icon" 
        onClick={toggleChat}
        style={{ opacity: isChatOpen ? 0 : 1 }}
      >
        💬
      </div>
      
      {/* Chat Container */}
      <div 
        className={`chat-container ${isChatOpen ? 'active' : ''}`}
        style={{
          transform: isChatOpen ? 'scale(1)' : 'scale(0)',
          opacity: isChatOpen ? 1 : 0
        }}
      >
        <div className="chat-header">
          Student Assistant
          <button className="close-btn" onClick={toggleChat}>×</button>
        </div>

        <div className="chat-messages">
          {messages.map((message, index) => (
            <div 
              key={index} 
              className={`message ${message.role}-message ${message.error ? 'error-message' : ''}`}
            >
              {message.content}
            </div>
          ))}
          {isTyping && (
            <div className="typing-indicator">
              Thinking...
            </div>
          )}
          {error && (
            <div className="error-banner">
              {error}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            autoComplete="off"
            disabled={isTyping}
          />
          <button 
            onClick={handleSendMessage} 
            disabled={isTyping || !inputValue.trim()}
          >
            Send
          </button>
        </div>
      </div>

      <style jsx>{`
        .chatbot-widget {
          position: relative;
        }
        
        .chat-icon {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 60px;
          height: 60px;
          background-color: #6e48aa;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
          font-size: 24px;
          cursor: pointer;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
          z-index: 1000;
          transition: all 0.3s ease;
        }
        
        .chat-icon:hover {
          transform: scale(1.1);
        }
        
        .chat-container {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 30%;
          min-width: 300px;
          max-height: 70vh;
          background-color: white;
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transform-origin: bottom right;
          transition: all 0.3s ease;
          z-index: 1001;
        }
        
        .chat-header {
          background-color: #6e48aa;
          color: white;
          padding: 15px 20px;
          font-size: 18px;
          font-weight: bold;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .close-btn {
          background: none;
          border: none;
          color: white;
          font-size: 20px;
          cursor: pointer;
        }
        
        .chat-messages {
          flex: 1;
          padding: 15px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .message {
          max-width: 80%;
          padding: 10px 15px;
          border-radius: 18px;
          line-height: 1.4;
          font-size: 14px;
          white-space: pre-wrap;
        }
        
        .user-message {
          align-self: flex-end;
          background-color: #6e48aa;
          color: white;
          border-bottom-right-radius: 5px;
        }
        
        .assistant-message {
          align-self: flex-start;
          background-color: #f0f0f0;
          color: #333;
          border-bottom-left-radius: 5px;
        }

        .error-message {
          background-color: #ffebee;
          color: #c62828;
          border: 1px solid #ffcdd2;
        }
        
        .chat-input {
          display: flex;
          padding: 12px;
          border-top: 1px solid #eee;
          background-color: #f9f9f9;
        }
        
        .chat-input input {
          flex: 1;
          padding: 10px 15px;
          border: 1px solid #ddd;
          border-radius: 25px;
          outline: none;
          font-size: 14px;
        }

        .chat-input input:disabled {
          background-color: #f5f5f5;
          cursor: not-allowed;
        }
        
        .chat-input button {
          background-color: #6e48aa;
          color: white;
          border: none;
          border-radius: 25px;
          padding: 0 15px;
          margin-left: 8px;
          cursor: pointer;
          font-size: 14px;
          transition: background-color 0.2s;
        }
        
        .chat-input button:hover:not(:disabled) {
          background-color: #5d3a99;
        }

        .chat-input button:disabled {
          background-color: #bbb;
          cursor: not-allowed;
        }
        
        .typing-indicator {
          align-self: flex-start;
          background-color: #f0f0f0;
          color: #666;
          padding: 10px 15px;
          border-radius: 18px;
          border-bottom-left-radius: 5px;
          font-style: italic;
          font-size: 14px;
        }

        .error-banner {
          align-self: center;
          background-color: #ffebee;
          color: #c62828;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 12px;
          margin: 8px 0;
          text-align: center;
          width: 90%;
        }
        
        @media (max-width: 768px) {
          .chat-container {
            width: 80%;
            max-height: 60vh;
          }
        }
      `}</style>
    </div>
  );
};

export default ChatbotWidget;
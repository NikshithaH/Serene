import React, { useState, useRef, useEffect } from 'react';
import { Message, ChatbotProps } from '../types/Message';
import { generateResponse } from '../utils/chatbotResponses';
import './Chatbot.css';

const Chatbot: React.FC<ChatbotProps> = ({
  onMessageSent,
  onSentimentAnalyzed,
  placeholder = "Share what's on your mind...",
  maxHeight = "500px"
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm here to listen and support you. Feel free to share what's on your mind, and I'll do my best to help.",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateMessageId = () => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: generateMessageId(),
      text: inputValue.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Call the callback if provided
    onMessageSent?.(userMessage);

    // Simulate typing delay for more natural feel
    setTimeout(() => {
      const response = generateResponse(userMessage.text);
      const botMessage: Message = {
        id: generateMessageId(),
        text: response.text,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);

      // Future NLP integration point - placeholder for sentiment analysis
      // onSentimentAnalyzed?.(userMessage, 'neutral', 0.5);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chatbot-container" style={{ maxHeight }}>
      <div className="chatbot-header">
        <div className="chatbot-avatar">
          <span>🤖</span>
        </div>
        <div className="chatbot-info">
          <h3>Sentiment Support Bot</h3>
          <span className="status">Online</span>
        </div>
      </div>

      <div className="messages-container">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
          >
            <div className="message-content">
              <p>{message.text}</p>
              <span className="message-time">{formatTime(message.timestamp)}</span>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="message bot-message">
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-container">
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          className="message-input"
          rows={1}
          disabled={isTyping}
        />
        <button
          onClick={handleSendMessage}
          disabled={!inputValue.trim() || isTyping}
          className="send-button"
        >
          <span>📤</span>
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
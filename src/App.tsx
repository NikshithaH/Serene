import React, { useState } from 'react';
import Chatbot from './components/Chatbot';
import { Message } from './types/Message';
import './App.css';

function App() {
  const [messageCount, setMessageCount] = useState(0);
  const [lastSentiment, setLastSentiment] = useState<string>('');

  const handleMessageSent = (message: Message) => {
    setMessageCount(prev => prev + 1);
    console.log('Message sent:', message);
  };

  const handleSentimentAnalyzed = (message: Message, sentiment: string, confidence: number) => {
    setLastSentiment(sentiment);
    console.log('Sentiment analyzed:', { message: message.text, sentiment, confidence });
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🧠 Sentiment Analysis Chatbot</h1>
        <p>A supportive AI companion for mental wellness and emotional support</p>
        <div className="stats">
          <div className="stat-item">
            <span className="stat-number">{messageCount}</span>
            <span className="stat-label">Messages Sent</span>
          </div>
          {lastSentiment && (
            <div className="stat-item">
              <span className="stat-number">{lastSentiment}</span>
              <span className="stat-label">Last Sentiment</span>
            </div>
          )}
        </div>
      </header>

      <main className="app-main">
        <div className="chatbot-wrapper">
          <Chatbot
            onMessageSent={handleMessageSent}
            onSentimentAnalyzed={handleSentimentAnalyzed}
            placeholder="Share your thoughts, feelings, or ask for support..."
            maxHeight="600px"
          />
        </div>
        
        <div className="info-panel">
          <h3>🌟 How I Can Help</h3>
          <ul>
            <li><strong>Emotional Support:</strong> Share your feelings and get empathetic responses</li>
            <li><strong>Motivation:</strong> Ask for encouragement when you need a boost</li>
            <li><strong>Stress Relief:</strong> Talk about anxiety or worries for supportive guidance</li>
            <li><strong>Goal Setting:</strong> Discuss your aspirations and get motivational advice</li>
          </ul>
          
          <div className="future-features">
            <h4>🚀 Coming Soon</h4>
            <p>Advanced sentiment analysis will provide personalized responses based on your emotional state and journal entries.</p>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with React and designed for mental wellness support</p>
        <p className="disclaimer">
          <em>This chatbot provides supportive responses but is not a replacement for professional mental health care.</em>
        </p>
      </footer>
    </div>
  );
}

export default App;
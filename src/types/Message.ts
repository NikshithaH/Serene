export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  sentiment?: 'positive' | 'negative' | 'neutral'; // For future NLP integration
  confidence?: number; // Sentiment confidence score for future use
}

export interface ChatbotResponse {
  text: string;
  type: 'motivational' | 'empathetic' | 'supportive' | 'general';
}

export interface ChatbotProps {
  onMessageSent?: (message: Message) => void;
  onSentimentAnalyzed?: (message: Message, sentiment: string, confidence: number) => void;
  placeholder?: string;
  maxHeight?: string;
}
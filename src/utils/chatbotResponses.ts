import { ChatbotResponse } from '../types/Message';

const motivationalResponses: string[] = [
  "You're doing great! Every step forward is progress, no matter how small.",
  "Remember, challenges are opportunities in disguise. You've got this!",
  "Your strength is greater than any challenge you face today.",
  "Progress, not perfection. You're on the right path!",
  "Believe in yourself - you have the power to overcome anything.",
];

const empatheticResponses: string[] = [
  "I hear you, and your feelings are completely valid.",
  "It sounds like you're going through a tough time. I'm here to listen.",
  "Thank you for sharing that with me. It takes courage to open up.",
  "Your emotions matter, and it's okay to feel the way you do.",
  "I understand this might be difficult. You're not alone in this.",
];

const supportiveResponses: string[] = [
  "I'm here to support you through whatever you're experiencing.",
  "Take things one moment at a time. You don't have to rush.",
  "It's okay to take breaks and be gentle with yourself.",
  "You're stronger than you realize, and I believe in you.",
  "Remember to celebrate small victories along the way.",
];

const generalResponses: string[] = [
  "Thank you for sharing that with me. How are you feeling right now?",
  "I'm listening. Would you like to tell me more about what's on your mind?",
  "That's interesting. How does that make you feel?",
  "I appreciate you opening up. What would be most helpful for you right now?",
  "Thanks for trusting me with your thoughts. I'm here to help however I can.",
];

export const generateResponse = (userMessage: string): ChatbotResponse => {
  const message = userMessage.toLowerCase();
  
  // Simple keyword-based response selection (can be replaced with NLP later)
  if (message.includes('sad') || message.includes('down') || message.includes('depressed') || 
      message.includes('upset') || message.includes('hurt')) {
    return {
      text: empatheticResponses[Math.floor(Math.random() * empatheticResponses.length)],
      type: 'empathetic'
    };
  }
  
  if (message.includes('anxious') || message.includes('worried') || message.includes('scared') || 
      message.includes('nervous') || message.includes('stress')) {
    return {
      text: supportiveResponses[Math.floor(Math.random() * supportiveResponses.length)],
      type: 'supportive'
    };
  }
  
  if (message.includes('motivation') || message.includes('inspire') || message.includes('goal') || 
      message.includes('achieve') || message.includes('success')) {
    return {
      text: motivationalResponses[Math.floor(Math.random() * motivationalResponses.length)],
      type: 'motivational'
    };
  }
  
  // Default to general supportive response
  return {
    text: generalResponses[Math.floor(Math.random() * generalResponses.length)],
    type: 'general'
  };
};
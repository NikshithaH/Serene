# 🧠 Sentiment Analysis Chatbot

A modern React chatbot component designed for mental wellness and emotional support. Built with TypeScript and designed to be easily extensible for future NLP integration.

## ✨ Features

- **Modern UI**: Clean, responsive design with smooth animations
- **Emotional Intelligence**: Keyword-based response system with motivational, empathetic, and supportive messages
- **Flexible Architecture**: Designed for easy integration of sentiment analysis and NLP capabilities
- **TypeScript Support**: Fully typed for better development experience
- **Mobile Responsive**: Works seamlessly across all device sizes
- **Real-time Interaction**: Typing indicators and smooth message flow

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Chatbot.tsx          # Main chatbot component
│   └── Chatbot.css          # Chatbot styling
├── types/
│   └── Message.ts           # TypeScript interfaces
├── utils/
│   └── chatbotResponses.ts  # Response generation logic
├── App.tsx                  # Main application component
├── App.css                  # App styling
├── index.tsx               # Application entry point
└── index.css               # Global styles
```

## 🤖 How It Works

The chatbot currently uses a simple keyword-based system to categorize user messages and provide appropriate responses:

- **Emotional Support**: Responds to words like "sad", "down", "depressed", "upset", "hurt"
- **Stress Relief**: Responds to words like "anxious", "worried", "scared", "nervous", "stress"
- **Motivation**: Responds to words like "motivation", "inspire", "goal", "achieve", "success"
- **General Support**: Default supportive responses for other messages

## 🔮 Future Enhancements

The architecture is designed to easily integrate:

- **Sentiment Analysis**: Real-time emotion detection from user messages
- **Journal Integration**: Analysis of longer-form journal entries
- **Personalized Responses**: Adaptive responses based on user history
- **Advanced NLP**: More sophisticated natural language understanding

## 🛠️ Customization

### Adding New Response Types

1. Add new response arrays in `src/utils/chatbotResponses.ts`
2. Update the `generateResponse` function with new keyword logic
3. Add the new type to the `ChatbotResponse` interface

### Styling

The component uses CSS modules and can be easily customized by modifying:
- `src/components/Chatbot.css` for the chatbot interface
- `src/App.css` for the main application layout

### Props

The `Chatbot` component accepts these props:

- `onMessageSent?: (message: Message) => void` - Callback when user sends a message
- `onSentimentAnalyzed?: (message: Message, sentiment: string, confidence: number) => void` - For future sentiment analysis integration
- `placeholder?: string` - Custom placeholder text for input
- `maxHeight?: string` - Maximum height of the chatbot container

## 🎨 Design Philosophy

- **Empathetic**: Warm, supportive visual design
- **Accessible**: High contrast, readable fonts, keyboard navigation
- **Professional**: Clean, modern interface suitable for wellness applications
- **Extensible**: Modular architecture for easy feature additions

## 📱 Responsive Design

The chatbot is fully responsive and includes:
- Desktop: Side-by-side layout with info panel
- Tablet: Stacked layout with reordered elements
- Mobile: Full-screen optimized interface

## 🧪 Testing

Run the test suite:
```bash
npm test
```

## 🚀 Building for Production

Create a production build:
```bash
npm run build
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## ⚠️ Disclaimer

This chatbot provides supportive responses but is not a replacement for professional mental health care. If you're experiencing serious mental health issues, please consult with a qualified healthcare professional.
import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your events assistant. I can help you find information about upcoming events, registration details, and more. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const quickReplies = [
    "Show upcoming events",
    "How to register?",
    "Event categories",
    "Contact information"
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);

    setInputMessage('');
  };

  const getBotResponse = (message) => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('events') || lowerMessage.includes('upcoming')) {
      return "We have several exciting events coming up! Check out our AI & Machine Learning Workshop on Oct 15th, Hackathon 2025 on Nov 20th, and more. You can view all events on the main page.";
    } else if (lowerMessage.includes('register') || lowerMessage.includes('registration')) {
      return "Registration is easy! Just click the 'Register Now' button on any event card. You'll be redirected to the registration form where you can complete your enrollment.";
    } else if (lowerMessage.includes('category') || lowerMessage.includes('categories')) {
      return "Our events span multiple categories: Tech workshops, Competitions, Festivals, and Educational seminars. Each event is clearly labeled with its category.";
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('help')) {
      return "You can reach us at events@cgc.edu.in or call +91 00000 00000. Our office is located at Block3, CGC Landran. Office hours: Monday–Friday, 9:15 AM–4:30 PM.";
    } else {
      return "I understand you're looking for information. You can ask me about upcoming events, registration process, event categories, or contact details. What would you like to know more about?";
    }
  };

  const handleQuickReply = (reply) => {
    setInputMessage(reply);
    setTimeout(() => handleSendMessage(), 100);
  };

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-accent text-background rounded-full flex items-center justify-center shadow-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-110"
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-surface rounded-xl shadow-2xl border border-gray-700 z-50 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-accent text-background p-4 flex items-center space-x-3">
            <Bot size={20} />
            <div>
              <h3 className="font-semibold">Events Assistant</h3>
              <p className="text-xs opacity-80">Online now</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-primary text-text-primary'
                      : 'bg-gray-700 text-text-primary'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Replies */}
          {messages.length === 1 && (
            <div className="px-4 pb-2">
              <div className="flex flex-wrap gap-1">
                {quickReplies.slice(0, 2).map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickReply(reply)}
                    className="text-xs px-2 py-1 bg-gray-700 text-text-secondary rounded-full hover:bg-gray-600 transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 bg-gray-700 text-text-primary text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                onClick={handleSendMessage}
                className="p-2 bg-accent text-background rounded-lg hover:bg-opacity-90 transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;

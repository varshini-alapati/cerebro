import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, ArrowLeft, Bot, User, Phone } from 'lucide-react';

interface TextSupportProps {
  onBack: () => void;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const aiResponses = {
  greeting: [
    "Hello! I'm here to listen and support you. How are you feeling today?",
    "Hi there! I'm glad you reached out. What's on your mind?",
    "Welcome! I'm here to provide a safe space for you to share. How can I help?"
  ],
  anxiety: [
    "I understand you're feeling anxious. That's completely valid. Let's try some breathing exercises together. Take a deep breath in for 4 counts, hold for 7, and exhale for 8.",
    "Anxiety can feel overwhelming, but you're taking a positive step by reaching out. Would you like to try a grounding technique? Name 5 things you can see around you.",
    "I hear that you're anxious. Remember, this feeling will pass. You've gotten through difficult times before, and you can get through this too."
  ],
  sad: [
    "I'm sorry you're feeling sad. Your feelings are valid and it's okay to not be okay sometimes. Would you like to talk about what's making you feel this way?",
    "Sadness is a natural human emotion. Thank you for trusting me with how you're feeling. You don't have to go through this alone.",
    "I can sense you're going through a difficult time. Remember that healing isn't linear, and it's okay to take things one day at a time."
  ],
  general: [
    "Thank you for sharing that with me. How has this been affecting your daily life?",
    "I appreciate you opening up. What kind of support feels most helpful to you right now?",
    "That sounds challenging. You're showing strength by reaching out for support.",
    "I'm here to listen without judgment. Would you like to explore some coping strategies together?"
  ]
};

const indianTextHelplines = [
  {
    name: 'WhatsApp Helpline - Vandrevala Foundation',
    contact: '+91 9999 666 555',
    description: 'Text support via WhatsApp for mental health concerns',
    availability: '24/7',
    languages: ['English', 'Hindi'],
    type: 'whatsapp'
  },
  {
    name: 'iCall Text Support',
    contact: '+91 9152 987 821',
    description: 'SMS and WhatsApp support for emotional wellness',
    availability: 'Mon-Sat 8AM-10PM',
    languages: ['English', 'Hindi', 'Marathi'],
    type: 'sms'
  },
  {
    name: 'YourDOST Chat',
    contact: 'yourdost.com/chat',
    description: 'Online chat platform with trained counselors',
    availability: '24/7',
    languages: ['English', 'Hindi', 'Bengali', 'Tamil'],
    type: 'web'
  },
  {
    name: 'Tele-MANAS Chat Support',
    contact: '14416',
    description: 'Government mental health chat support',
    availability: '24/7',
    languages: ['English', 'Hindi', 'Regional Languages'],
    type: 'chat'
  },
  {
    name: 'NIMHANS WhatsApp Support',
    contact: '+91 80 2699 1930',
    description: 'Professional mental health support via WhatsApp',
    availability: 'Mon-Fri 9AM-5PM',
    languages: ['English', 'Kannada', 'Hindi'],
    type: 'whatsapp'
  },
  {
    name: 'Fortis Mental Health Chat',
    contact: 'chat.fortishealthcare.com/mental-health',
    description: 'Hospital-based mental health chat support',
    availability: 'Mon-Sun 9AM-9PM',
    languages: ['English', 'Hindi'],
    type: 'web'
  }
];

export default function TextSupport({ onBack }: TextSupportProps) {
  const [activeTab, setActiveTab] = useState<'ai' | 'human'>('ai');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI wellness companion. I'm here to listen and provide support. How are you feeling today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety') || lowerMessage.includes('worried')) {
      return aiResponses.anxiety[Math.floor(Math.random() * aiResponses.anxiety.length)];
    }
    if (lowerMessage.includes('sad') || lowerMessage.includes('depressed') || lowerMessage.includes('down')) {
      return aiResponses.sad[Math.floor(Math.random() * aiResponses.sad.length)];
    }
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return aiResponses.greeting[Math.floor(Math.random() * aiResponses.greeting.length)];
    }
    
    return aiResponses.general[Math.floor(Math.random() * aiResponses.general.length)];
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputText),
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 h-[600px] flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>
        <h2 className="text-xl font-bold text-gray-900">Text Support</h2>
        <div></div>
      </div>

      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
            activeTab === 'ai'
              ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-500'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Bot className="w-4 h-4 inline mr-2" />
          AI Wellness Chat
        </button>
        <button
          onClick={() => setActiveTab('human')}
          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
            activeTab === 'human'
              ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-500'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <MessageCircle className="w-4 h-4 inline mr-2" />
          Human Counselors
        </button>
      </div>

      {activeTab === 'ai' && (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="bg-blue-500 text-white p-2 rounded-xl hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              This AI provides supportive responses but is not a replacement for professional help
            </p>
          </div>
        </>
      )}

      {activeTab === 'human' && (
        <div className="flex-1 p-6">
          <div className="text-center mb-6">
            <MessageCircle className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Connect with Human Counselors</h3>
            <p className="text-gray-600">
              Reach out to trained mental health professionals via text and chat platforms
            </p>
          </div>

          <div className="space-y-4">
            {indianTextHelplines.map((helpline, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{helpline.name}</h4>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                    {helpline.availability}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{helpline.description}</p>
                <div className="mb-3">
                  <p className="text-xs text-gray-500 mb-1">Languages:</p>
                  <div className="flex flex-wrap gap-1">
                    {helpline.languages.map((lang, langIndex) => (
                      <span key={langIndex} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-mono text-gray-900">{helpline.contact}</span>
                  <button
                    onClick={() => {
                      if (helpline.type === 'web') {
                        window.open(`https://${helpline.contact}`, '_blank');
                      } else if (helpline.type === 'whatsapp') {
                        window.open(`https://wa.me/${helpline.contact.replace(/[^0-9]/g, '')}`, '_blank');
                      } else {
                        window.open(`tel:${helpline.contact}`, '_blank');
                      }
                    }}
                    className={`text-white px-3 py-1 rounded-lg transition-colors text-sm flex items-center space-x-1 ${
                      helpline.type === 'whatsapp' ? 'bg-green-500 hover:bg-green-600' :
                      helpline.type === 'web' ? 'bg-blue-500 hover:bg-blue-600' :
                      'bg-purple-500 hover:bg-purple-600'
                    }`}
                  >
                    {helpline.type === 'whatsapp' && <MessageCircle size={14} />}
                    {helpline.type === 'web' && <MessageCircle size={14} />}
                    {helpline.type === 'chat' && <MessageCircle size={14} />}
                    {helpline.type === 'sms' && <Phone size={14} />}
                    <span>
                      {helpline.type === 'whatsapp' ? 'WhatsApp' :
                       helpline.type === 'web' ? 'Chat Online' :
                       helpline.type === 'chat' ? 'Start Chat' :
                       'Call/SMS'}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
            <h4 className="font-semibold text-yellow-900 mb-2">Text Support Tips</h4>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• Be honest about how you're feeling</li>
              <li>• Take your time to express yourself</li>
              <li>• Ask questions if you need clarification</li>
              <li>• Remember that counselors are there to help, not judge</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
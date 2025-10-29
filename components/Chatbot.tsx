import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot } from 'lucide-react';
import { startChat } from '../services/geminiService';
import type { Chat, GenerateContentResponse } from '@google/genai';
import Loader from './Loader';
// Assuming react-markdown is installed. It's needed to render markdown from the bot.
import ReactMarkdown from 'react-markdown';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !chatRef.current) {
      chatRef.current = startChat();
      setMessages([{ sender: 'bot', text: "Hello! I'm the CMLRE AI assistant. How can I help you with our marine data today?" }]);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      if (chatRef.current) {
        const response: GenerateContentResponse = await chatRef.current.sendMessage({ message: currentInput });
        // Use response.text to get the bot's message
        const botMessage: Message = { sender: 'bot', text: response.text };
        setMessages(prev => [...prev, botMessage]);
      }
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: Message = { sender: 'bot', text: "Sorry, I encountered an error. Please try again." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 bg-gold-500 hover:bg-gold-600 text-cod-gray-950 p-4 rounded-full shadow-lg transition-transform hover:scale-110 animate-fade-in z-40"
        aria-label="Open chat"
      >
        <MessageSquare className="h-8 w-8" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-8 right-8 w-96 h-[600px] bg-cod-gray-900 border border-gold-600/20 rounded-2xl shadow-2xl flex flex-col animate-slide-up-fast z-40">
      <div className="flex items-center justify-between p-4 border-b border-gold-600/10">
        <div className="flex items-center space-x-2">
            <Bot className="h-6 w-6 text-gold-400" />
            <h3 className="font-bold text-gold-400">AI Assistant</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-gold-400">
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
             {msg.sender === 'bot' && <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0 mt-1"><Bot className="w-5 h-5 text-gold-400" /></div>}
             <div className={`max-w-xs px-4 py-2.5 rounded-2xl ${msg.sender === 'user' ? 'bg-gold-500 text-cod-gray-950 rounded-br-lg' : 'bg-cod-gray-800 text-slate-300 rounded-bl-lg'}`}>
               <div className="prose prose-sm prose-invert max-w-none prose-p:my-0 prose-ul:my-2 prose-ol:my-2">
                 <ReactMarkdown>{msg.text}</ReactMarkdown>
               </div>
             </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex items-start gap-3">
                 <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0 mt-1"><Bot className="w-5 h-5 text-gold-400" /></div>
                <div className="max-w-xs px-4 py-2.5 rounded-2xl bg-cod-gray-800 text-slate-300 rounded-bl-lg">
                    <Loader />
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gold-600/10">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about data..."
            className="w-full bg-cod-gray-950/50 border border-gold-600/20 rounded-full py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all"
            disabled={isLoading}
          />
          <button onClick={handleSend} disabled={isLoading} className="absolute right-2 top-1/2 -translate-y-1/2 bg-gold-500 hover:bg-gold-600 text-cod-gray-950 p-2 rounded-full transition-colors disabled:bg-slate-500">
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;

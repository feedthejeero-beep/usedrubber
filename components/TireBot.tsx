import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles, ArrowRight } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { Button } from './Button';
import { FACEBOOK_MARKETPLACE_URL } from '../constants';

export const TireBot: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: "Hi! I'm your virtual tire expert. Tell me what vehicle you drive (e.g., '2018 Honda Civic' or 'Ford Transit'), and I'll tell you what tire size to look for in our inventory." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      if (!process.env.API_KEY) {
        throw new Error("API Key not found");
      }

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const systemInstruction = `You are a helpful, rugged, and direct tire shop assistant for 'BoldMove Tires'. 
      Your goal is to help customers identify the correct tire size and type for their specific vehicle (Sedan, Truck, or Commercial Van).
      
      Style Guide:
      - Be concise and professional but friendly. Blue-collar friendly.
      - If they ask for a price, say "Prices vary by condition, please check our Facebook Marketplace listings for the latest stock."
      - Always end helpful advice by encouraging them to click the 'Shop on Facebook' button.
      - If they mention a vehicle, give the standard OEM tire size ranges for that vehicle.
      
      Inventory Context:
      - We specialize in used tires for everyday cars (Civics, Corollas), Work Trucks (F150, Silverado), and Commercial Vans (Sprinters, Transits).
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          ...messages.map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
          })),
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: systemInstruction,
        }
      });

      const reply = response.text || "I'm having trouble connecting to the garage. Please check our listings directly!";
      
      setMessages(prev => [...prev, { role: 'model', text: reply }]);
    } catch (error) {
      console.error("Error generating response:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm taking a break. Please check our Facebook page for immediate help!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section id="expert" className="py-20 bg-brand-yellow text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-black/10 px-3 py-1 rounded-full mb-6">
              <Sparkles size={16} className="text-black" />
              <span className="text-black text-sm font-bold uppercase tracking-wider">AI Powered Assistant</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase leading-none mb-6">
              Not sure what<br />you need?
            </h2>
            <p className="text-xl font-medium mb-8 opacity-80">
              Don't guess with your safety. Tell our AI expert what you drive, and get instant recommendations on tire sizes and load ratings before you buy.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black text-brand-yellow rounded-full flex items-center justify-center font-bold text-xl">1</div>
                <p className="font-bold text-lg">Type your vehicle model</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black text-brand-yellow rounded-full flex items-center justify-center font-bold text-xl">2</div>
                <p className="font-bold text-lg">Get exact tire specs</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black text-brand-yellow rounded-full flex items-center justify-center font-bold text-xl">3</div>
                <p className="font-bold text-lg">Find matching tires in our stock</p>
              </div>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="bg-white rounded-lg shadow-2xl overflow-hidden border-4 border-black h-[500px] flex flex-col">
            
            {/* Chat Header */}
            <div className="bg-black p-4 flex items-center gap-3">
              <div className="bg-brand-yellow p-2 rounded-full">
                <Bot size={24} className="text-black" />
              </div>
              <div>
                <h3 className="text-white font-display font-bold uppercase text-lg">Tire Fitment Expert</h3>
                <p className="text-gray-400 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Online
                </p>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl p-4 ${
                    msg.role === 'user' 
                      ? 'bg-black text-white rounded-br-none' 
                      : 'bg-gray-200 text-black rounded-bl-none'
                  }`}>
                    <p className="text-sm md:text-base whitespace-pre-wrap">{msg.text}</p>
                    {msg.role === 'model' && idx === messages.length - 1 && !isLoading && (
                       <button 
                         onClick={() => window.open(FACEBOOK_MARKETPLACE_URL, '_blank')}
                         className="mt-3 text-xs font-bold uppercase text-blue-600 hover:underline flex items-center gap-1"
                       >
                         Check Current Stock <ArrowRight size={12}/>
                       </button>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-200 rounded-2xl rounded-bl-none p-4 flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin text-gray-500" />
                    <span className="text-sm text-gray-500">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="e.g. 2015 Ford F150 XLT..."
                  className="flex-1 bg-gray-100 border-0 rounded-lg px-4 py-3 text-black placeholder-gray-500 focus:ring-2 focus:ring-brand-yellow focus:outline-none"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="bg-black text-brand-yellow p-3 rounded-lg hover:bg-gray-800 disabled:opacity-50 transition-colors"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
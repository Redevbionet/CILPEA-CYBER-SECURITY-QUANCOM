import React, { useState, useRef, useEffect } from 'react';
import { generateSecurityAdvice } from '../services/geminiService';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';

export const Advisor: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'สวัสดีครับ ผมคือ CilPea AI Advisor ยินดีให้คำปรึกษาด้านความปลอดภัยไซเบอร์เบื้องต้น มีข้อสงสัยเรื่องใดสอบถามได้เลยครับ',
      timestamp: new Date()
    }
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

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await generateSecurityAdvice(input);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section id="ai-advisor" className="py-20 bg-gray-50 dark:bg-cyber-black relative border-t border-gray-200 dark:border-cyber-gray transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">CilPea AI Advisor</h2>
          <p className="text-gray-600 dark:text-gray-400">ปรึกษาปัญหาความปลอดภัยเบื้องต้นด้วย AI อัจฉริยะ (Powered by Gemini)</p>
        </div>

        <div className="bg-white dark:bg-cyber-dark border border-gray-200 dark:border-cyber-gray rounded-xl overflow-hidden shadow-2xl dark:shadow-cyber-green/5 h-[600px] flex flex-col transition-colors duration-300">
          {/* Chat Window */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-cyber-gray scrollbar-track-transparent">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-green-600 dark:bg-cyber-green text-white dark:text-black' : 'bg-gray-200 dark:bg-cyber-gray text-green-600 dark:text-cyber-green'}`}>
                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div className={`p-3 rounded-lg text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-green-50 dark:bg-cyber-green/10 text-gray-900 dark:text-white border border-green-200 dark:border-cyber-green/30' 
                      : 'bg-gray-100 dark:bg-cyber-gray/30 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-cyber-gray/50'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start w-full">
                <div className="flex flex-row items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-cyber-gray text-green-600 dark:text-cyber-green flex items-center justify-center shrink-0">
                    <Bot size={16} />
                  </div>
                  <div className="p-3 bg-gray-100 dark:bg-cyber-gray/30 rounded-lg flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    กำลังวิเคราะห์...
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white dark:bg-cyber-dark border-t border-gray-200 dark:border-cyber-gray transition-colors duration-300">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="พิมพ์คำถามของคุณที่นี่..."
                className="flex-1 bg-gray-50 dark:bg-black border border-gray-300 dark:border-cyber-gray text-gray-900 dark:text-white text-sm rounded-lg focus:ring-1 focus:ring-green-600 dark:focus:ring-cyber-green focus:border-green-600 dark:focus:border-cyber-green block w-full p-2.5 outline-none transition-all placeholder-gray-500 dark:placeholder-gray-600"
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="bg-green-600 dark:bg-cyber-green hover:bg-green-700 dark:hover:bg-white text-white dark:text-black font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-600 mt-2 text-center">
              *คำแนะนำจาก AI เป็นเพียงข้อมูลเบื้องต้น ไม่สามารถทดแทนการตรวจสอบจากผู้เชี่ยวชาญได้
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
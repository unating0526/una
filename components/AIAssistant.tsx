
import React, { useState, useRef, useEffect } from 'react';
import { getChatResponse } from '../services/gemini';
import { Message } from '../types';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: '您好，我是華航企業永續小助手。有什麼關於機隊、ESG 或營運數據的問題我可以幫您解答嗎？' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    const history = messages.map(m => ({
      role: m.role === 'user' ? 'user' as const : 'model' as const,
      parts: [{ text: m.content }]
    }));

    const response = await getChatResponse(input, history);
    setMessages(prev => [...prev, { role: 'assistant', content: response || 'No response.' }]);
    setLoading(false);
  };

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-[1000] w-14 h-14 bg-red-500 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all group"
      >
        <i className={`fa-solid ${isOpen ? 'fa-times' : 'fa-robot'} text-white text-2xl`}></i>
        <span className="absolute right-full mr-4 bg-white text-slate-900 px-3 py-1 rounded text-xs font-bold opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none">
          CAL ESG Assistant
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-8 z-[1000] w-[350px] md:w-[400px] h-[500px] glass-panel border border-white/20 rounded-2xl flex flex-col overflow-hidden shadow-2xl animate-[fadeIn_0.3s_ease-out]">
          <div className="p-4 bg-red-500/10 border-b border-white/10 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
              <i className="fa-solid fa-plane-up text-white text-xs"></i>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">CAL ESG Assistant</h4>
              <p className="text-[10px] text-red-400 uppercase tracking-widest font-bold">Online</p>
            </div>
          </div>

          <div 
            ref={scrollRef}
            className="flex-grow p-4 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-white/10"
          >
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${
                  m.role === 'user' ? 'bg-red-500 text-white rounded-tr-none' : 'bg-white/10 text-slate-200 rounded-tl-none border border-white/10'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/10 px-4 py-3 rounded-2xl rounded-tl-none animate-pulse">
                  <div className="flex gap-1">
                    <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
                    <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white/5 border-top border-white/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="詢問有關華航永續發展的事..."
              className="flex-grow bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-red-500 transition-colors"
            />
            <button 
              onClick={handleSend}
              className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
            >
              <i className="fa-solid fa-paper-plane text-xs"></i>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;

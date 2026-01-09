
import React, { useState, useRef, useEffect } from 'react';
import { generateTattooConcept } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIConsultant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Olá. Sou o Consultor Criativo do Gaabink. Que história você deseja eternizar na sua pele hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await generateTattooConcept(input);
    const modelMsg: ChatMessage = { role: 'model', text: response };
    setMessages(prev => [...prev, modelMsg]);
    setIsLoading(false);
  };

  return (
    <div className="container mx-auto max-w-4xl relative z-10">
      <div className="text-center mb-16">
        <span className="text-zinc-500 uppercase tracking-[0.4em] text-xs block mb-4">Experiência Imersiva</span>
        <h2 className="font-cinzel text-4xl md:text-5xl mb-6">LABORATÓRIO DE CONCEITOS</h2>
        <p className="text-zinc-400 font-light max-w-2xl mx-auto">
          Use nossa inteligência artificial para amadurecer sua ideia. Descreva sentimentos, memórias ou referências visuais e veja como transformamos isso em arte.
        </p>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden shadow-2xl">
        <div 
          ref={scrollRef}
          className="h-[500px] overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] p-5 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                  ? 'bg-white text-black font-medium' 
                  : 'bg-zinc-900 text-zinc-300 border border-zinc-800'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-black/40 border-t border-zinc-800 flex gap-4">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ex: Quero uma fênix que simbolize renascimento após uma perda..."
            className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-white transition-colors"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="bg-white text-black px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all disabled:opacity-50"
          >
            {isLoading ? '...' : 'Enviar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIConsultant;

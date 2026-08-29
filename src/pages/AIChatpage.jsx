import React, { useState } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';

export default function AIChatPage() {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: "Hello Karthik! I'm your EduMindAI personal tutor. What concept would you like to explore today?" }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');

    setTimeout(() => {
      setMessages(prev => [
        ...prev, 
        { sender: 'ai', text: `That's a great question regarding "${userMsg}". As your adaptive AI tutor, I can break this down into core principles...` }
      ]);
    }, 1000);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col max-w-5xl mx-auto">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Bot className="text-cyan-400 w-6 h-6" /> AI Tutor Assistant
        </h1>
        <p className="text-slate-400 text-sm">Ask questions, clear doubts, and get step-by-step guidance.</p>
      </div>

      <div className="flex-1 glass-card flex flex-col overflow-hidden border border-white/10">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'}`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`p-4 rounded-2xl max-w-[80%] text-sm leading-relaxed ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-[#050816] border border-white/10 text-slate-200 rounded-tl-none'}`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-[#03050C] border-t border-white/10">
          <div className="flex gap-2 mb-3 overflow-x-auto pb-1 scrollbar-hide">
            {['Explain Graph Algorithms', 'What is Process Synchronization?', 'Explain Normalization'].map((sug, i) => (
              <button 
                key={i}
                onClick={() => setInput(sug)}
                className="whitespace-nowrap px-3.5 py-1.5 rounded-full border border-cyan-500/30 text-cyan-300 text-xs hover:bg-cyan-500/10 transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3" /> {sug}
              </button>
            ))}
          </div>
          <form onSubmit={handleSend} className="relative">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your AI tutor anything..."
              className="w-full bg-[#111827] border border-white/10 rounded-xl pl-4 pr-14 py-3.5 text-sm text-white focus:outline-none focus:border-cyan-400 transition-all"
            />
            <button type="submit" className="absolute right-2 top-2 bottom-2 px-3 bg-gradient-ai rounded-lg text-white hover:opacity-90 transition-opacity flex items-center justify-center">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
'use client';
import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import api from '@/lib/axios';

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! Ask me anything about blood donation eligibility, preparation, or aftercare.' }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input;
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);
    try {
      const { data } = await api.post('/chatbot/ask', { message: userMsg });
      setMessages((prev) => [...prev, { role: 'bot', text: data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'bot', text: 'Error connecting to assistant.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open ? (
        <div className="w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-rose-600 text-white px-4 py-3 flex justify-between items-center font-semibold">
            <span>🩸 BloodCare AI Assistant</span>
            <button onClick={() => setOpen(false)}><X size={18} /></button>
          </div>
          <div className="h-80 overflow-y-auto p-4 space-y-3 bg-slate-50 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`p-3 rounded-xl max-w-[85%] ${m.role === 'user' ? 'bg-rose-600 text-white ml-auto' : 'bg-white border text-slate-800'}`}>
                {m.text}
              </div>
            ))}
            {loading && <div className="text-xs text-slate-400">Typing...</div>}
          </div>
          <form onSubmit={sendMessage} className="p-2 border-t flex gap-2 bg-white">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about eligibility..." className="flex-1 text-sm px-3 py-2 border rounded-lg focus:outline-rose-500" />
            <button type="submit" className="bg-rose-600 text-white p-2 rounded-lg hover:bg-rose-700"><Send size={16} /></button>
          </form>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} className="bg-rose-600 hover:bg-rose-700 text-white p-4 rounded-full shadow-lg flex items-center gap-2">
          <MessageCircle size={22} /> <span className="hidden sm:inline text-sm font-medium">BloodCare AI</span>
        </button>
      )}
    </div>
  );
}
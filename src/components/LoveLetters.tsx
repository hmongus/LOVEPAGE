import { useState, useEffect } from 'react';
import { Heart, ChevronRight, Mail } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Message {
  id: string;
  message: string;
  category: string;
}

export function LoveLetters() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      const { data } = await supabase.from('love_messages').select('*');
      if (data) setMessages(data);
      setLoading(false);
    };
    fetchMessages();
  }, []);

  if (loading) return <div className="text-white">Loading your love letters...</div>;

  const current = messages[currentIndex];
  const progress = ((currentIndex + 1) / messages.length) * 100;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % messages.length);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <Mail className="text-pink-300" size={32} />
        <h2 className="text-3xl font-bold text-white">Love Letters</h2>
      </div>

      <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl min-h-48 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="inline-block px-4 py-2 bg-pink-500/30 rounded-full border border-pink-400/50">
            <span className="text-pink-200 text-sm font-semibold uppercase tracking-wider">
              Message {currentIndex + 1} of {messages.length}
            </span>
          </div>

          <p className="text-2xl md:text-4xl font-light text-white leading-relaxed">
            "{current?.message}"
          </p>

          <div className="w-full bg-white/10 rounded-full h-1">
            <div
              className="bg-gradient-to-r from-pink-400 to-red-500 h-1 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          onClick={handleNext}
          className="mt-8 flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-semibold rounded-full transition-all transform hover:scale-105 active:scale-95"
        >
          <span>Next Letter</span>
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}

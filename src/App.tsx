import { useState, useEffect, useRef } from 'react';
import { Heart, Menu, X, Sparkles } from 'lucide-react';
import { LoveLetters } from './components/LoveLetters';
import { Achievements } from './components/Achievements';
import { LoveGame } from './components/LoveGame';
import { PhotoMemories } from './components/PhotoMemories';

function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'letters' | 'game' | 'achievements' | 'memories'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stats, setStats] = useState({
    hearts_sent: 0,
    messages_read: 0,
    level: 1,
    total_time_spent: 0,
  });
  const timerRef = useRef<NodeJS.Timeout>();
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    startTimeRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setStats(prev => ({
        ...prev,
        total_time_spent: Math.floor((Date.now() - startTimeRef.current) / 1000),
      }));
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleHeartSent = () => {
    setStats(prev => ({
      ...prev,
      hearts_sent: prev.hearts_sent + 1,
      level: Math.floor(prev.hearts_sent / 20) + 1,
    }));
  };

  const handleMessageRead = () => {
    setStats(prev => ({
      ...prev,
      messages_read: prev.messages_read + 1,
    }));
  };

  const tabs = [
    { id: 'home', label: 'Home', icon: Heart },
    { id: 'letters', label: 'Letters', icon: null },
    { id: 'game', label: 'Game', icon: null },
    { id: 'memories', label: 'Memories', icon: null },
    { id: 'achievements', label: 'Achievements', icon: null },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900/30 to-gray-900 text-white relative overflow-hidden">
      <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0gMTAwIDAgTCAwIDAgMCAxMDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40 pointer-events-none" />

      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="text-red-500" size={32} fill="currentColor" />
            <span className="text-2xl font-bold">I Love You</span>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white hover:bg-white/10 p-2 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="hidden md:flex items-center gap-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-red-500 text-white'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4 text-sm">
            <div className="text-center">
              <p className="text-white/70">Level</p>
              <p className="text-2xl font-bold text-red-400">{stats.level}</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="text-white/70">Hearts</p>
              <p className="text-2xl font-bold text-red-400">{stats.hearts_sent}</p>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-black/50 backdrop-blur-xl">
            <div className="p-4 space-y-2">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as typeof activeTab);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 rounded-lg font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-red-500 text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main className="relative z-10 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          {activeTab === 'home' && (
            <div className="space-y-12 text-center animate-fade-in">
              <div className="space-y-6">
                <div className="flex items-center justify-center gap-3 mb-4 animate-pulse-slow">
                  <Sparkles className="text-pink-400 animate-spin-slow" size={32} />
                  <Heart className="text-red-500 animate-bounce-slow" size={48} fill="currentColor" />
                  <Sparkles className="text-pink-400 animate-spin-slow" size={32} />
                </div>

                <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-red-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                  I Love You
                </h1>

                <div className="space-y-4 max-w-2xl mx-auto">
                  <p className="text-2xl md:text-3xl text-white/90">
                    More than words could ever say
                  </p>
                  <p className="text-xl text-white/70">
                    Explore this experience to see how much you mean to me
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12">
                <button
                  onClick={() => setActiveTab('letters')}
                  className="p-6 bg-gradient-to-br from-pink-500/20 to-red-500/20 hover:from-pink-500/40 hover:to-red-500/40 rounded-2xl border border-pink-400/50 transition-all transform hover:scale-105"
                >
                  <p className="text-sm text-white/70 mb-2">Love Letters</p>
                  <p className="text-4xl font-bold text-pink-400">10</p>
                </button>

                <button
                  onClick={() => setActiveTab('game')}
                  className="p-6 bg-gradient-to-br from-red-500/20 to-orange-500/20 hover:from-red-500/40 hover:to-orange-500/40 rounded-2xl border border-red-400/50 transition-all transform hover:scale-105"
                >
                  <p className="text-sm text-white/70 mb-2">Love Clicker</p>
                  <p className="text-4xl font-bold text-red-400">{stats.hearts_sent}</p>
                </button>

                <button
                  onClick={() => setActiveTab('memories')}
                  className="p-6 bg-gradient-to-br from-rose-500/20 to-pink-500/20 hover:from-rose-500/40 hover:to-pink-500/40 rounded-2xl border border-rose-400/50 transition-all transform hover:scale-105"
                >
                  <p className="text-sm text-white/70 mb-2">Memories</p>
                  <p className="text-4xl font-bold text-rose-400">4</p>
                </button>

                <button
                  onClick={() => setActiveTab('achievements')}
                  className="p-6 bg-gradient-to-br from-yellow-500/20 to-amber-500/20 hover:from-yellow-500/40 hover:to-amber-500/40 rounded-2xl border border-yellow-400/50 transition-all transform hover:scale-105"
                >
                  <p className="text-sm text-white/70 mb-2">Achievements</p>
                  <p className="text-4xl font-bold text-yellow-400">{stats.messages_read}/7</p>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'letters' && (
            <div onClick={handleMessageRead}>
              <LoveLetters />
            </div>
          )}

          {activeTab === 'game' && (
            <LoveGame onHeartSent={handleHeartSent} />
          )}

          {activeTab === 'memories' && (
            <PhotoMemories />
          )}

          {activeTab === 'achievements' && (
            <Achievements stats={stats} />
          )}
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-40 backdrop-blur-xl bg-black/30 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-white/60 text-sm">
          <p>Made with infinite love</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

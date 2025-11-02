import { useState, useEffect } from 'react';
import { Heart, Zap } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function LoveGame({ onHeartSent }: { onHeartSent: () => void }) {
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [combo, setCombo] = useState(0);

  const handleHeartClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onHeartSent();
    setScore(s => s + 10 + combo);
    setCombo(c => c + 1);

    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const newParticles: Particle[] = [];

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      newParticles.push({
        id: Math.random(),
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        vx: Math.cos(angle) * 5,
        vy: Math.sin(angle) * 5,
      });
    }

    setParticles(prev => [...prev, ...newParticles]);

    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 1000);
  };

  const handleComboReset = () => {
    if (combo > 0) {
      setCombo(0);
    }
  };

  useEffect(() => {
    if (!gameActive && score === 0) return;

    const timer = setTimeout(() => {
      handleComboReset();
    }, 2000);

    return () => clearTimeout(timer);
  }, [combo]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <Zap className="text-red-400" size={32} />
        <h2 className="text-3xl font-bold text-white">Love Clicker</h2>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <p className="text-white/70 text-sm font-semibold">Score</p>
            <p className="text-4xl font-bold text-red-400 mt-2">{score}</p>
          </div>
          {combo > 0 && (
            <div className="bg-yellow-500/20 backdrop-blur-lg rounded-2xl p-6 border border-yellow-400/50 animate-pulse">
              <p className="text-yellow-300 text-sm font-semibold">Combo!</p>
              <p className="text-4xl font-bold text-yellow-300 mt-2">x{combo}</p>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={handleHeartClick}
            className="w-full py-24 bg-gradient-to-br from-red-500 via-pink-500 to-red-600 hover:from-red-600 hover:via-pink-600 hover:to-red-700 text-white font-bold rounded-3xl transition-all transform hover:scale-110 active:scale-95 shadow-2xl border-4 border-red-300/50 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
            <Heart className="w-24 h-24 mx-auto fill-white text-white" />
            <p className="mt-4 text-xl font-semibold">TAP TO LOVE!</p>

            {particles.map(p => (
              <div
                key={p.id}
                className="absolute pointer-events-none animate-float-particle"
                style={{
                  left: p.x,
                  top: p.y,
                  '--tx': `${p.vx * 100}px`,
                  '--ty': `${p.vy * 100}px`,
                } as React.CSSProperties & { '--tx': string; '--ty': string }}
              >
                <Heart className="w-6 h-6 text-red-300 fill-red-300" />
              </div>
            ))}
          </button>
        </div>

        <p className="text-white/60 text-center text-sm">
          Keep tapping to build a combo!
        </p>
      </div>
    </div>
  );
}

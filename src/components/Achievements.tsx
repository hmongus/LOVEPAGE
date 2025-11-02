import { useState, useEffect } from 'react';
import { Trophy, Lock } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked_at: string | null;
}

const iconMap: Record<string, React.ReactNode> = {
  Heart: <LucideIcons.Heart size={32} />,
  MessageCircle: <LucideIcons.MessageCircle size={32} />,
  Sparkles: <LucideIcons.Sparkles size={32} />,
  Infinity: <LucideIcons.Infinity size={32} />,
  Users: <LucideIcons.Users size={32} />,
  Star: <LucideIcons.Star size={32} />,
};

export function Achievements({ stats }: { stats: { hearts_sent: number; messages_read: number; total_time_spent: number } }) {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAchievements = async () => {
      const { data } = await supabase.from('achievements').select('*');
      if (data) {
        const updated = data.map(ach => {
          if (ach.title === 'Sweet Talker' && stats.messages_read >= 5) {
            return { ...ach, unlocked_at: new Date().toISOString() };
          }
          if (ach.title === 'Devoted Heart' && stats.messages_read >= 25) {
            return { ...ach, unlocked_at: new Date().toISOString() };
          }
          if (ach.title === 'Love Master' && stats.messages_read >= 50) {
            return { ...ach, unlocked_at: new Date().toISOString() };
          }
          if (ach.title === 'Infinity' && stats.hearts_sent >= 100) {
            return { ...ach, unlocked_at: new Date().toISOString() };
          }
          if (ach.title === 'Soulmate' && stats.total_time_spent >= 1800) {
            return { ...ach, unlocked_at: new Date().toISOString() };
          }
          return ach;
        });
        setAchievements(updated);
      }
      setLoading(false);
    };
    fetchAchievements();
  }, [stats]);

  if (loading) return <div className="text-white">Loading achievements...</div>;

  const unlockedCount = achievements.filter(a => a.unlocked_at).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <Trophy className="text-yellow-300" size={32} />
        <h2 className="text-3xl font-bold text-white">Achievements</h2>
        <span className="text-xl text-yellow-300 font-bold">
          {unlockedCount}/{achievements.length}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {achievements.map(achievement => (
          <div
            key={achievement.id}
            className={`p-6 rounded-2xl border-2 transition-all transform hover:scale-105 ${
              achievement.unlocked_at
                ? 'bg-gradient-to-br from-yellow-500/20 to-amber-500/10 border-yellow-400/50 shadow-lg shadow-yellow-500/20'
                : 'bg-white/5 border-white/10 opacity-60'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${achievement.unlocked_at ? 'bg-yellow-400/20' : 'bg-white/10'}`}>
                {achievement.unlocked_at ? (
                  <div className="text-yellow-300">{iconMap[achievement.icon]}</div>
                ) : (
                  <Lock className="text-white/50" size={32} />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">{achievement.title}</h3>
                <p className="text-sm text-white/70 mt-1">{achievement.description}</p>
                {achievement.unlocked_at && (
                  <p className="text-xs text-yellow-300 mt-2 font-semibold">
                    Unlocked!
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

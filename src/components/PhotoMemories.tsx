import { Heart, Plus } from 'lucide-react';
import { useState } from 'react';

interface Memory {
  id: string;
  url: string;
  caption: string;
}

const defaultMemories: Memory[] = [
  {
    id: '1',
    url: 'https://images.pexels.com/photos/1590779/pexels-photo-1590779.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Our adventure',
  },
  {
    id: '2',
    url: 'https://images.pexels.com/photos/1657519/pexels-photo-1657519.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Sunset together',
  },
  {
    id: '3',
    url: 'https://images.pexels.com/photos/1546720/pexels-photo-1546720.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Our happy place',
  },
  {
    id: '4',
    url: 'https://images.pexels.com/photos/2115286/pexels-photo-2115286.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Beautiful moments',
  },
];

export function PhotoMemories() {
  const [memories] = useState<Memory[]>(defaultMemories);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = memories.find(m => m.id === selectedId);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="text-red-400" size={32} fill="currentColor" />
        <h2 className="text-3xl font-bold text-white">Memories</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {memories.map(memory => (
          <button
            key={memory.id}
            onClick={() => setSelectedId(memory.id)}
            className={`relative h-24 rounded-xl overflow-hidden transition-all transform hover:scale-110 border-2 ${
              selectedId === memory.id
                ? 'border-pink-400 ring-2 ring-pink-400 scale-110'
                : 'border-white/20 hover:border-white/40'
            }`}
          >
            <img
              src={memory.url}
              alt={memory.caption}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors" />
          </button>
        ))}

        <button className="h-24 rounded-xl border-2 border-dashed border-white/30 hover:border-white/60 flex items-center justify-center bg-white/5 hover:bg-white/10 transition-all transform hover:scale-110">
          <Plus className="text-white/50 hover:text-white/70" size={32} />
        </button>
      </div>

      {selected && (
        <div className="mt-8 animate-fade-in">
          <div className="relative rounded-3xl overflow-hidden h-80 border-4 border-pink-400/50 shadow-2xl">
            <img
              src={selected.url}
              alt={selected.caption}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-2xl font-bold text-white">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

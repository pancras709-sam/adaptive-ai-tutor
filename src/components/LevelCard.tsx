import { SkillLevel } from '../types';
import { Sparkles, Compass, Zap, Check } from 'lucide-react';

interface LevelCardProps {
  level: SkillLevel;
  title: string;
  tagline: string;
  description: string;
  points: string[];
  isSelected: boolean;
  onSelect: (level: SkillLevel) => void;
}

export function LevelCard({
  level,
  title,
  tagline,
  description,
  points,
  isSelected,
  onSelect,
}: LevelCardProps) {
  const getIcon = () => {
    switch (level) {
      case 'Beginner':
        return <Compass className="w-6 h-6 text-emerald-400" />;
      case 'Intermediate':
        return <Sparkles className="w-6 h-6 text-orange-400" />;
      case 'Advanced':
        return <Zap className="w-6 h-6 text-amber-400" />;
    }
  };

  const getBorderColor = () => {
    if (isSelected) {
      return 'border-orange-500 ring-2 ring-orange-500/30 bg-zinc-900 shadow-lg shadow-orange-500/10';
    }
    return 'border-zinc-800 hover:border-zinc-700 bg-zinc-900/80 hover:bg-zinc-900';
  };

  return (
    <div
      id={`level-card-${level.toLowerCase()}`}
      onClick={() => onSelect(level)}
      className={`relative flex flex-col p-6 rounded-2xl border transition-all duration-200 cursor-pointer shadow-md ${getBorderColor()}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-xl bg-black border border-zinc-800">
          {getIcon()}
        </div>
        {isSelected ? (
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-orange-500 text-black">
            <Check className="w-3.5 h-3.5" /> Selected
          </span>
        ) : (
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">
            {level}
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
      <p className="text-xs font-semibold text-orange-400 mb-2">{tagline}</p>
      <p className="text-sm text-zinc-300 mb-4 leading-relaxed">{description}</p>

      <div className="mt-auto pt-4 border-t border-zinc-800">
        <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
          Teaching Style
        </p>
        <ul className="space-y-1.5 text-xs text-zinc-300">
          {points.map((point, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


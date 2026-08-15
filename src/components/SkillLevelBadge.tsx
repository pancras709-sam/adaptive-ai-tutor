import React from 'react';
import { SkillLevel } from '../types';
import { Sparkles, Zap, Trophy, ShieldAlert } from 'lucide-react';

interface SkillLevelBadgeProps {
  level: SkillLevel | null;
  size?: 'sm' | 'md' | 'lg';
  showDescription?: boolean;
  className?: string;
}

export const SkillLevelBadge: React.FC<SkillLevelBadgeProps> = ({
  level,
  size = 'md',
  showDescription = false,
  className = '',
}) => {
  if (!level) {
    return (
      <span
        id="level-badge-unassessed"
        className={`inline-flex items-center gap-1.5 font-medium rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800 ${
          size === 'sm' ? 'px-2.5 py-0.5 text-xs' : size === 'lg' ? 'px-4 py-1.5 text-base' : 'px-3 py-1 text-sm'
        } ${className}`}
      >
        <ShieldAlert className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />
        <span>Not Assessed</span>
      </span>
    );
  }

  const configs = {
    Beginner: {
      color: 'bg-emerald-950/60 text-emerald-300 border-emerald-800/80 hover:bg-emerald-900/60',
      icon: Sparkles,
      tagline: 'Simple analogies & step-by-step foundations',
      badgeLabel: 'Beginner Level',
      stars: '★☆☆',
    },
    Intermediate: {
      color: 'bg-orange-950/60 text-orange-300 border-orange-700/80 hover:bg-orange-900/60',
      icon: Zap,
      tagline: 'Technical depth & practical problem-solving',
      badgeLabel: 'Intermediate Level',
      stars: '★★☆',
    },
    Advanced: {
      color: 'bg-amber-950/60 text-amber-300 border-amber-700/80 hover:bg-amber-900/60',
      icon: Trophy,
      tagline: 'Deep architecture, optimization & edge cases',
      badgeLabel: 'Advanced Level',
      stars: '★★★',
    },
  };

  const config = configs[level] || configs.Beginner;
  const Icon = config.icon;

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <span
        id={`level-badge-${level.toLowerCase()}`}
        className={`inline-flex items-center gap-1.5 font-semibold rounded-full border transition-colors ${config.color} ${
          size === 'sm' ? 'px-2.5 py-0.5 text-xs' : size === 'lg' ? 'px-4 py-1.5 text-base' : 'px-3 py-1 text-sm'
        }`}
      >
        <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />
        <span>{level}</span>
        <span className="text-xs opacity-75 ml-0.5 tracking-tighter">{config.stars}</span>
      </span>
      {showDescription && (
        <span className="text-xs text-zinc-400 hidden sm:inline-block">
          {config.tagline}
        </span>
      )}
    </div>
  );
};


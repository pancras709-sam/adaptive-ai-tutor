import React from 'react';

interface VoiceVisualizerProps {
  mode: 'speaking' | 'listening';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const VoiceVisualizer: React.FC<VoiceVisualizerProps> = ({
  mode,
  size = 'md',
  className = '',
}) => {
  const barCount = size === 'sm' ? 4 : size === 'lg' ? 8 : 6;
  const heightClass = size === 'sm' ? 'h-3.5' : size === 'lg' ? 'h-6' : 'h-4.5';
  const widthClass = size === 'sm' ? 'w-0.5' : size === 'lg' ? 'w-1' : 'w-0.5 sm:w-1';

  if (mode === 'listening') {
    return (
      <div className={`inline-flex items-center gap-1 ${className}`}>
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
        </span>
        <div className={`flex items-center gap-0.5 ${heightClass}`}>
          {Array.from({ length: barCount }).map((_, i) => (
            <span
              key={i}
              className={`${widthClass} rounded-full bg-orange-500 transition-all duration-150 animate-pulse`}
              style={{
                height: `${25 + ((i * 37) % 75)}%`,
                animationDelay: `${i * 120}ms`,
                animationDuration: '600ms',
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Speaking mode (Equalizer soundwave)
  return (
    <div className={`inline-flex items-center gap-1 ${className}`}>
      <div className={`flex items-center gap-0.5 sm:gap-1 ${heightClass}`}>
        {Array.from({ length: barCount }).map((_, i) => (
          <span
            key={i}
            className={`${widthClass} rounded-full bg-orange-400 transition-all duration-150 animate-pulse`}
            style={{
              height: `${30 + ((i * 47) % 70)}%`,
              animationDelay: `${(i % 4) * 150}ms`,
              animationDuration: '750ms',
            }}
          />
        ))}
      </div>
    </div>
  );
};


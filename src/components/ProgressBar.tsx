interface ProgressBarProps {
  progress: number; // 0 to 100
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ProgressBar({
  progress,
  showLabel = true,
  size = 'md',
  className = '',
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  const heightClass = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3.5',
  }[size];

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex items-center justify-between text-xs font-medium text-zinc-400 mb-1.5">
          <span>Overall Progress</span>
          <span className="font-bold text-orange-400">{clamped}%</span>
        </div>
      )}
      <div className={`w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 ${heightClass}`}>
        <div
          className="h-full bg-gradient-to-r from-orange-500 via-orange-400 to-amber-400 rounded-full transition-all duration-500 ease-out shadow-sm shadow-orange-500/50"
          style={{ width: `${clamped}%` }}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}


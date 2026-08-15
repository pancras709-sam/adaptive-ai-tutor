import React from 'react';
import { Volume2, Pause, Play, Square } from 'lucide-react';
import { useVoice } from '../../context/VoiceContext';
import { SkillLevel } from '../../types';
import { VoiceVisualizer } from './VoiceVisualizer';

interface VoiceListenButtonProps {
  text: string;
  title?: string;
  trackId?: string;
  level?: SkillLevel;
  variant?: 'compact' | 'button' | 'hero' | 'minimal';
  label?: string;
  className?: string;
}

export const VoiceListenButton: React.FC<VoiceListenButtonProps> = ({
  text,
  title = 'AI Tutor Explanation',
  trackId,
  level,
  variant = 'compact',
  label = 'Listen',
  className = '',
}) => {
  const {
    speakingStatus,
    activeTrack,
    speak,
    pauseSpeaking,
    resumeSpeaking,
    stopSpeaking,
    isTtsSupported,
  } = useVoice();

  if (!isTtsSupported) return null;

  const isCurrentTrack = Boolean(trackId && activeTrack?.id === trackId);
  const isPlayingThis = isCurrentTrack && speakingStatus === 'speaking';
  const isPausedThis = isCurrentTrack && speakingStatus === 'paused';

  const handlePrimaryClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlayingThis) {
      pauseSpeaking();
    } else if (isPausedThis) {
      resumeSpeaking();
    } else {
      speak(text, title, trackId, level);
    }
  };

  const handleStopClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    stopSpeaking();
  };

  // Hero variant (used in Lesson Header: "🔊 Explain Aloud")
  if (variant === 'hero') {
    return (
      <div className={`inline-flex items-center gap-1.5 ${className}`}>
        <button
          type="button"
          onClick={handlePrimaryClick}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-md cursor-pointer ${
            isPlayingThis
              ? 'bg-orange-500 text-black ring-2 ring-orange-400/50 shadow-orange-500/25'
              : isPausedThis
              ? 'bg-amber-950 text-amber-300 border border-amber-800'
              : 'bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/30'
          }`}
          title={isPlayingThis ? 'Pause Voice' : 'Explain Aloud using AI Voice (High Volume)'}
        >
          {isPlayingThis ? (
            <>
              <Pause className="w-4 h-4 text-black" />
              <span>Pause Speech</span>
              <VoiceVisualizer mode="speaking" size="sm" />
            </>
          ) : isPausedThis ? (
            <>
              <Play className="w-4 h-4 fill-current text-amber-300" />
              <span>Resume Speech</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-orange-400" />
              <span>{label || 'Explain Aloud (Voice)'}</span>
            </>
          )}
        </button>

        {(isPlayingThis || isPausedThis) && (
          <button
            type="button"
            onClick={handleStopClick}
            className="p-2 rounded-xl text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors"
            title="Stop Voice Output"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
          </button>
        )}
      </div>
    );
  }

  // Button variant (e.g. for general CTA)
  if (variant === 'button') {
    return (
      <div className={`inline-flex items-center gap-1 ${className}`}>
        <button
          type="button"
          onClick={handlePrimaryClick}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
            isPlayingThis
              ? 'bg-orange-500 text-black'
              : 'bg-zinc-900 text-orange-400 hover:bg-zinc-800 border border-zinc-800'
          }`}
        >
          {isPlayingThis ? (
            <>
              <Pause className="w-3.5 h-3.5 text-black" />
              <span>Playing</span>
              <VoiceVisualizer mode="speaking" size="sm" />
            </>
          ) : isPausedThis ? (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-orange-400" />
              <span>{label}</span>
            </>
          )}
        </button>

        {(isPlayingThis || isPausedThis) && (
          <button
            type="button"
            onClick={handleStopClick}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-zinc-900"
            title="Stop"
          >
            <Square className="w-3 h-3 fill-current" />
          </button>
        )}
      </div>
    );
  }

  // Compact variant (default for chat messages)
  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={handlePrimaryClick}
        aria-label={isPlayingThis ? 'Pause voice' : 'Listen to response'}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
          isPlayingThis
            ? 'bg-orange-500 text-black shadow-xs'
            : isPausedThis
            ? 'bg-amber-950 text-amber-300 border border-amber-800'
            : 'bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-orange-500/40 hover:text-orange-400'
        }`}
        title={isPlayingThis ? 'Pause speech' : 'Listen to this explanation'}
      >
        {isPlayingThis ? (
          <>
            <Pause className="w-3 h-3 text-black" />
            <span>Pause</span>
            <VoiceVisualizer mode="speaking" size="sm" />
          </>
        ) : isPausedThis ? (
          <>
            <Play className="w-3 h-3 fill-current" />
            <span>Resume</span>
          </>
        ) : (
          <>
            <Volume2 className="w-3 h-3 text-orange-400" />
            <span>{label}</span>
          </>
        )}
      </button>

      {(isPlayingThis || isPausedThis) && (
        <button
          type="button"
          onClick={handleStopClick}
          className="p-1 rounded-md text-zinc-400 hover:text-rose-400 hover:bg-zinc-900 transition-colors"
          title="Stop reading aloud"
        >
          <Square className="w-2.5 h-2.5 fill-current" />
        </button>
      )}
    </div>
  );
};


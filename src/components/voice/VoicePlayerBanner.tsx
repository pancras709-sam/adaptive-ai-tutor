import React from 'react';
import { Volume2, Pause, Play, Square, Sliders } from 'lucide-react';
import { useVoice } from '../../context/VoiceContext';
import { VoiceVisualizer } from './VoiceVisualizer';

export const VoicePlayerBanner: React.FC = () => {
  const {
    settings,
    updateSettings,
    speakingStatus,
    activeTrack,
    pauseSpeaking,
    resumeSpeaking,
    stopSpeaking,
    openVoiceSettings,
  } = useVoice();

  if (speakingStatus === 'idle' || !activeTrack) return null;

  const isSpeaking = speakingStatus === 'speaking';
  const isHighVolume = (typeof settings.volume === 'number' ? settings.volume : 1.0) >= 0.95;

  return (
    <div
      id="voice-player-floating-banner"
      className="fixed bottom-5 right-5 left-5 sm:left-auto sm:max-w-md z-40 animate-in fade-in slide-in-from-bottom-4 duration-300 pointer-events-auto"
    >
      <div className="p-3.5 sm:p-4 rounded-2xl bg-zinc-950/95 text-white shadow-2xl border border-orange-500/40 backdrop-blur-md flex items-center justify-between gap-3">
        {/* Left: Speaker icon & Equalizer info */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-9 h-9 rounded-xl bg-orange-500 text-black flex items-center justify-center shrink-0 shadow-md shadow-orange-500/30 relative">
            <Volume2 className="w-5 h-5 text-black" />
            {isSpeaking && (
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-orange-400 truncate">
                Genz AI Tutor Voice
              </span>
              <span
                className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40"
                title="High sound volume active"
              >
                High Sound 🔊
              </span>
              {activeTrack.level && (
                <span className="text-[10px] uppercase font-bold px-1.5 py-0.2 rounded bg-zinc-900 text-zinc-300 border border-zinc-700">
                  {activeTrack.level}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <p className="text-[11px] text-zinc-300 truncate">
                {activeTrack.title}
              </p>
              {isSpeaking && <VoiceVisualizer mode="speaking" size="sm" />}
            </div>
          </div>
        </div>

        {/* Right: Controls (Pause/Resume, High Volume Toggle, Settings, Stop) */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={isSpeaking ? pauseSpeaking : resumeSpeaking}
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-orange-400 border border-zinc-800 transition-colors"
            title={isSpeaking ? 'Pause speech' : 'Resume speech'}
            aria-label={isSpeaking ? 'Pause speech' : 'Resume speech'}
          >
            {isSpeaking ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={() => updateSettings({ volume: 1.0 })}
            className={`p-2 rounded-xl transition-colors ${
              isHighVolume
                ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
            title="Keep sound high (100%)"
            aria-label="Keep sound high"
          >
            <Volume2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={openVoiceSettings}
            className="p-2 rounded-xl text-zinc-400 hover:text-orange-400 hover:bg-zinc-900 transition-colors hidden sm:flex items-center justify-center"
            title="Voice settings"
            aria-label="Voice settings"
          >
            <Sliders className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={stopSpeaking}
            className="p-2 rounded-xl text-zinc-400 hover:text-rose-400 hover:bg-zinc-900 transition-colors"
            title="Stop voice"
            aria-label="Stop voice"
          >
            <Square className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>
    </div>
  );
};


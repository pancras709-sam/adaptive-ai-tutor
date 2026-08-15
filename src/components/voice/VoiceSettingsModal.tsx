import React from 'react';
import { X, Volume2, Volume1, Sliders, Play, Sparkles, Check, Mic } from 'lucide-react';
import { useVoice } from '../../context/VoiceContext';
import { VoiceSpeedPreset } from '../../types/voice';
import { SkillLevel } from '../../types';

interface VoiceSettingsModalProps {
  currentLevel?: SkillLevel;
}

export const VoiceSettingsModal: React.FC<VoiceSettingsModalProps> = ({
  currentLevel = 'Beginner',
}) => {
  const {
    settings,
    updateSettings,
    availableVoices,
    testVoice,
    speakingStatus,
    isSettingsModalOpen,
    closeVoiceSettings,
    isTtsSupported,
    isSttSupported,
  } = useVoice();

  if (!isSettingsModalOpen) return null;

  const currentVolume = typeof settings.volume === 'number' ? settings.volume : 1.0;

  const speedOptions: { preset: VoiceSpeedPreset; label: string; desc: string }[] = [
    {
      preset: 'adaptive',
      label: 'Adaptive (Level-Based)',
      desc: `Auto-calibrated for ${currentLevel} (${
        currentLevel === 'Beginner'
          ? '0.88x gentle pace'
          : currentLevel === 'Intermediate'
          ? '1.0x standard pace'
          : '1.12x brisk pace'
      })`,
    },
    { preset: 'slow', label: 'Slow (0.8x)', desc: 'Ideal for taking detailed notes' },
    { preset: 'normal', label: 'Normal (1.0x)', desc: 'Standard conversational speaking rate' },
    { preset: 'fast', label: 'Fast (1.2x)', desc: 'Speedy overview for rapid revision' },
  ];

  const volumePresets = [
    { label: 'High (100%)', value: 1.0, desc: 'Maximum clarity & loudness (Active Default)' },
    { label: 'Medium (80%)', value: 0.8, desc: 'Balanced volume' },
    { label: 'Soft (60%)', value: 0.6, desc: 'Quieter audio' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-zinc-900 text-white rounded-3xl p-6 sm:p-7 max-w-xl w-full shadow-2xl border border-zinc-800 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={closeVoiceSettings}
          className="absolute top-5 right-5 p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          aria-label="Close voice settings"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/30 text-xs font-semibold mb-2">
            <Sliders className="w-3.5 h-3.5" />
            <span>Voice & Audio Preferences</span>
          </div>
          <h3 className="text-xl font-bold text-white">Genz Ai tutir Voice Settings</h3>
          <p className="text-xs sm:text-sm text-zinc-400">
            Customize voice models, high sound volume, speaking pace, and speech recognition.
          </p>
        </div>

        <div className="space-y-5">
          {/* Level Adaptive Intelligence Notice */}
          <div className="p-4 rounded-2xl bg-black/60 border border-orange-500/30">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-orange-500 text-black shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-xs space-y-1">
                <h4 className="font-bold text-white">
                  Active Learner Tier: <span className="text-orange-400">{currentLevel}</span>
                </h4>
                <p className="text-zinc-300 leading-relaxed">
                  {currentLevel === 'Beginner'
                    ? 'Beginner mode uses a gentle 0.88x pace, simpler analogies, and natural concept pauses.'
                    : currentLevel === 'Intermediate'
                    ? 'Intermediate mode uses a standard 1.0x pace with balanced technical depth.'
                    : 'Advanced mode delivers concise, high-density algorithmic explanations at a brisk 1.12x pace.'}
                </p>
              </div>
            </div>
          </div>

          {/* Sound Volume Control (Keep Sound High) */}
          <div className="p-4 rounded-2xl bg-zinc-950 border border-orange-500/30">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-orange-400">
                🔊 Sound Volume (Keep Sound High)
              </label>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40">
                {currentVolume >= 0.95 ? 'High (100%) 🔥' : `${Math.round(currentVolume * 100)}%`}
              </span>
            </div>

            {/* Volume Presets */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              {volumePresets.map((vPreset) => {
                const isSelected = Math.abs(currentVolume - vPreset.value) < 0.05;
                return (
                  <button
                    key={vPreset.label}
                    type="button"
                    onClick={() => updateSettings({ volume: vPreset.value })}
                    className={`p-2.5 rounded-xl text-left border transition-all ${
                      isSelected
                        ? 'border-orange-500 bg-orange-500/20 text-orange-300 ring-2 ring-orange-500/30 font-bold'
                        : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">
                        {vPreset.label}
                      </span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-orange-400" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Volume Slider for Fine Adjustment */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-black border border-zinc-800">
              <Volume1 className="w-4 h-4 text-zinc-500 shrink-0" />
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={currentVolume}
                onChange={(e) => updateSettings({ volume: parseFloat(e.target.value) })}
                className="w-full accent-orange-500 cursor-pointer"
                aria-label="Sound volume slider"
              />
              <Volume2 className="w-4 h-4 text-orange-400 shrink-0" />
            </div>
          </div>

          {/* Speaking Speed Preset */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
              Speaking Speed
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {speedOptions.map((opt) => {
                const isSelected = settings.speedPreset === opt.preset;
                return (
                  <button
                    key={opt.preset}
                    type="button"
                    onClick={() => updateSettings({ speedPreset: opt.preset })}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      isSelected
                        ? 'border-orange-500 bg-orange-500/10 ring-2 ring-orange-500/20 text-white'
                        : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white">
                        {opt.label}
                      </span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-orange-400" />}
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-snug">
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Voice Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
              Synthesizer Voice
            </label>
            {isTtsSupported ? (
              <select
                id="voice-synthesizer-select"
                value={settings.voiceURI}
                onChange={(e) => updateSettings({ voiceURI: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-800 bg-black text-white text-xs sm:text-sm font-medium focus:ring-2 focus:ring-orange-500 focus:outline-hidden"
              >
                <option value="">Default AI Tutor Voice (Recommended)</option>
                {availableVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            ) : (
              <p className="text-xs text-rose-400">Text-to-speech is unavailable in this environment.</p>
            )}
          </div>

          {/* System Capability Badges */}
          <div className="pt-2 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-zinc-400">
                <Mic className={`w-3.5 h-3.5 ${isSttSupported ? 'text-orange-400' : 'text-zinc-600'}`} />
                <span>Microphone: {isSttSupported ? 'Ready' : 'Not Supported'}</span>
              </span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                <Volume2 className={`w-3.5 h-3.5 ${isTtsSupported ? 'text-orange-400' : 'text-zinc-600'}`} />
                <span>Audio Engine: {isTtsSupported ? 'High Sound Ready' : 'Not Supported'}</span>
              </span>
            </div>

            <button
              type="button"
              id="test-voice-btn"
              onClick={() => testVoice()}
              disabled={!isTtsSupported}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500 text-black hover:bg-orange-400 font-bold transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{speakingStatus === 'speaking' ? 'Playing Sample...' : 'Test Voice'}</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-zinc-800 flex justify-end">
          <button
            type="button"
            onClick={closeVoiceSettings}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-orange-500 text-black hover:bg-orange-400 transition-colors"
          >
            Save & Done
          </button>
        </div>
      </div>
    </div>
  );
};


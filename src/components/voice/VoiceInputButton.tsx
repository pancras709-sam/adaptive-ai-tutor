import React, { useState } from 'react';
import { Mic, MicOff, Loader2, AlertCircle } from 'lucide-react';
import { useVoice } from '../../context/VoiceContext';
import { VoiceVisualizer } from './VoiceVisualizer';

interface VoiceInputButtonProps {
  onTranscriptChange: (text: string) => void;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const VoiceInputButton: React.FC<VoiceInputButtonProps> = ({
  onTranscriptChange,
  disabled = false,
  className = '',
  size = 'md',
}) => {
  const {
    recognitionStatus,
    interimTranscript,
    sttError,
    startListening,
    stopListening,
    clearSttError,
    isSttSupported,
  } = useVoice();

  const [showErrorTooltip, setShowErrorTooltip] = useState(false);

  const isListening = recognitionStatus === 'listening';
  const isProcessing = recognitionStatus === 'processing';

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (disabled) return;

    if (!isSttSupported) {
      setShowErrorTooltip(true);
      setTimeout(() => setShowErrorTooltip(false), 4000);
      return;
    }

    if (isListening) {
      stopListening();
    } else {
      clearSttError();
      startListening((finalText) => {
        onTranscriptChange(finalText);
      });
    }
  };

  const buttonSizeClasses =
    size === 'sm'
      ? 'p-2 sm:p-2.5 min-w-[38px] min-h-[38px] text-xs'
      : size === 'lg'
      ? 'p-3.5 sm:p-4 min-w-[50px] min-h-[50px] text-base'
      : 'p-2.5 sm:p-3 min-w-[44px] min-h-[44px] text-sm';

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        id="voice-input-mic-btn"
        onClick={handleClick}
        disabled={disabled}
        aria-label={isListening ? 'Stop listening' : 'Speak your question'}
        title={
          !isSttSupported
            ? 'Voice input not supported in this browser'
            : isListening
            ? 'Listening... Click to stop'
            : 'Click to speak your question'
        }
        className={`rounded-xl flex items-center justify-center font-bold transition-all duration-200 cursor-pointer select-none relative ${buttonSizeClasses} ${
          isListening
            ? 'bg-orange-500 hover:bg-orange-400 text-black ring-4 ring-orange-500/30 animate-pulse shadow-lg shadow-orange-500/20'
            : isProcessing
            ? 'bg-amber-500 text-black'
            : !isSttSupported
            ? 'bg-zinc-900 text-zinc-600 border border-zinc-800'
            : 'bg-zinc-900 hover:bg-zinc-800 text-orange-400 border border-zinc-800 hover:border-orange-500/50 shadow-sm hover:scale-105 active:scale-95'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      >
        {isProcessing ? (
          <Loader2 className="w-4 h-4 animate-spin text-black" />
        ) : isListening ? (
          <div className="flex items-center gap-1.5">
            <Mic className="w-4 h-4 text-black" />
            <VoiceVisualizer mode="listening" size="sm" />
          </div>
        ) : !isSttSupported ? (
          <MicOff className="w-4 h-4 text-zinc-600" />
        ) : (
          <Mic className="w-4 h-4 text-orange-400" />
        )}
      </button>

      {/* Floating Listening Feedback Pill */}
      {isListening && (
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap z-50 pointer-events-none">
          <div className="px-3.5 py-1.5 rounded-full bg-zinc-950 text-white text-xs font-semibold shadow-xl border border-orange-500/40 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span>{interimTranscript ? `"${interimTranscript}"` : 'Listening... Speak now'}</span>
          </div>
        </div>
      )}

      {/* Error / Unsupported Toast */}
      {(sttError || showErrorTooltip) && (
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-64 max-w-[85vw] z-50">
          <div className="p-2.5 rounded-xl bg-zinc-950 border border-rose-800 text-[11px] text-rose-300 shadow-xl flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span className="flex-1">
              {sttError || 'Voice input is not supported in this browser. You can type your question instead.'}
            </span>
            <button
              onClick={() => {
                clearSttError();
                setShowErrorTooltip(false);
              }}
              className="text-zinc-400 hover:text-white font-bold px-1"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


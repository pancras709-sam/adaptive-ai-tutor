import React, { createContext, useContext, useState } from 'react';
import { SkillLevel } from '../types';
import { useVoiceTutor } from '../hooks/useVoiceTutor';
import {
  VoiceSettings,
  VoiceRecognitionStatus,
  VoiceSpeakingStatus,
  ActiveVoiceTrack,
} from '../types/voice';

interface VoiceContextType {
  settings: VoiceSettings;
  updateSettings: (partial: Partial<VoiceSettings>) => void;
  availableVoices: SpeechSynthesisVoice[];
  // STT
  recognitionStatus: VoiceRecognitionStatus;
  interimTranscript: string;
  sttError: string | null;
  startListening: (onResult?: (text: string) => void) => void;
  stopListening: () => void;
  clearSttError: () => void;
  isSttSupported: boolean;
  // TTS
  speakingStatus: VoiceSpeakingStatus;
  activeTrack: ActiveVoiceTrack | null;
  speak: (text: string, title?: string, trackId?: string, customLevel?: SkillLevel) => void;
  pauseSpeaking: () => void;
  resumeSpeaking: () => void;
  stopSpeaking: () => void;
  togglePlayPause: (text: string, title?: string, trackId?: string, customLevel?: SkillLevel) => void;
  testVoice: (sampleText?: string) => void;
  isTtsSupported: boolean;
  // Modal state
  isSettingsModalOpen: boolean;
  openVoiceSettings: () => void;
  closeVoiceSettings: () => void;
}

const VoiceContext = createContext<VoiceContextType | null>(null);

export const VoiceProvider: React.FC<{
  currentLevel?: SkillLevel;
  children: React.ReactNode;
}> = ({ currentLevel = 'Beginner', children }) => {
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  const voice = useVoiceTutor({ currentLevel });

  return (
    <VoiceContext.Provider
      value={{
        ...voice,
        isSettingsModalOpen,
        openVoiceSettings: () => setIsSettingsModalOpen(true),
        closeVoiceSettings: () => setIsSettingsModalOpen(false),
      }}
    >
      {children}
    </VoiceContext.Provider>
  );
};

export function useVoice(): VoiceContextType {
  const context = useContext(VoiceContext);
  if (!context) {
    throw new Error('useVoice must be used within a VoiceProvider');
  }
  return context;
}

import { SkillLevel } from './index';

export type VoiceSpeedPreset = 'slow' | 'normal' | 'fast' | 'adaptive';

export interface VoiceSettings {
  voiceURI: string;
  speedPreset: VoiceSpeedPreset;
  pitch: number;
  volume: number; // 0.0 to 1.0 (default 1.0 for high/max clarity sound)
  autoReadAITutor: boolean;
}

export type VoiceRecognitionStatus =
  | 'idle'
  | 'listening'
  | 'processing'
  | 'error'
  | 'unsupported';

export type VoiceSpeakingStatus = 'idle' | 'speaking' | 'paused';

export interface ActiveVoiceTrack {
  id: string;
  title: string;
  rawText: string;
  cleanText: string;
  level?: SkillLevel;
}

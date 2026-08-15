import { SkillLevel } from '../types';
import { VoiceSpeedPreset, VoiceSettings } from '../types/voice';

export const DEFAULT_VOICE_SETTINGS: VoiceSettings = {
  voiceURI: '',
  speedPreset: 'adaptive',
  pitch: 1.0,
  volume: 1.0, // High / maximum clear sound volume
  autoReadAITutor: false,
};

const STORAGE_KEY = 'ai_tutor_voice_settings_v1';

export function loadSavedVoiceSettings(): VoiceSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_VOICE_SETTINGS,
        ...parsed,
        // Ensure volume is always defined and defaulted to 1.0 (High)
        volume: typeof parsed.volume === 'number' ? parsed.volume : 1.0,
      };
    }
  } catch (e) {
    console.warn('Failed to load voice settings from localStorage:', e);
  }
  return DEFAULT_VOICE_SETTINGS;
}

export function saveVoiceSettingsToStorage(settings: VoiceSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (e) {
    console.warn('Failed to save voice settings to localStorage:', e);
  }
}

/**
 * Strips code blocks, markdown syntax, and developer artifacts
 * so the SpeechSynthesis reads natural-language explanation aloud cleanly.
 */
export function stripCodeAndMarkdownForSpeech(text: string): string {
  if (!text) return '';

  let cleaned = text;

  // Replace multi-line code blocks with a brief spoken note
  cleaned = cleaned.replace(/```(?:[\w-]+)?\s*[\s\S]*?```/g, ' [Code example displayed on screen] ');

  // Replace inline code e.g. `System.out.println()` with spoken text
  cleaned = cleaned.replace(/`([^`]+)`/g, '$1');

  // Strip Markdown links [Label](url) -> Label
  cleaned = cleaned.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

  // Strip markdown images ![alt](url) -> ''
  cleaned = cleaned.replace(/!\[[^\]]*\]\([^)]*\)/g, '');

  // Strip Markdown headers (### Heading -> Heading)
  cleaned = cleaned.replace(/^#{1,6}\s+(.+)$/gm, '$1.');

  // Strip bold and italic markdown tags (**text**, *text*, __text__, _text_)
  cleaned = cleaned.replace(/(\*\*|__)(.*?)\1/g, '$2');
  cleaned = cleaned.replace(/(\*|_)(.*?)\1/g, '$2');

  // Strip blockquote markers
  cleaned = cleaned.replace(/^>\s+/gm, '');

  // Convert markdown list markers (* item, - item, 1. item) into natural sentence pauses
  cleaned = cleaned.replace(/^[\*\-]\s+(.+)$/gm, '$1.');
  cleaned = cleaned.replace(/^\d+\.\s+(.+)$/gm, '$1.');

  // Strip HTML tags if any
  cleaned = cleaned.replace(/<[^>]*>/g, '');

  // Replace table lines and horizontal rules
  cleaned = cleaned.replace(/^[\|\-\:\s]+$/gm, '');
  cleaned = cleaned.replace(/\|/g, ', ');

  // Remove multiple consecutive spaces / newlines
  cleaned = cleaned.replace(/\s+/g, ' ').trim();

  return cleaned;
}

/**
 * Calculates effective speech rate based on user speed preset and detected level
 */
export function getRateForLevel(level: SkillLevel, speedPreset: VoiceSpeedPreset): number {
  if (speedPreset === 'slow') return 0.82;
  if (speedPreset === 'normal') return 1.0;
  if (speedPreset === 'fast') return 1.22;

  // Adaptive speed calibrated to learner level:
  switch (level) {
    case 'Beginner':
      // Slower, deliberate pacing to allow comprehension of foundational concepts
      return 0.88;
    case 'Intermediate':
      // Normal conversational pace
      return 1.0;
    case 'Advanced':
      // Brisk, efficient pace for experienced developers
      return 1.12;
    default:
      return 1.0;
  }
}

/**
 * Calculates effective pitch based on learner level
 */
export function getPitchForLevel(level: SkillLevel, basePitch = 1.0): number {
  switch (level) {
    case 'Beginner':
      // Slightly warmer, encouraging tone
      return Math.min(2.0, basePitch * 1.04);
    case 'Intermediate':
      return basePitch;
    case 'Advanced':
      // Crisp, focused delivery
      return Math.max(0.6, basePitch * 0.98);
    default:
      return basePitch;
  }
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
}

export function isSpeechSynthesisSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

/**
 * Retrieves browser SpeechSynthesis voices sorted with English and high-quality voices first
 */
export function getPreferredVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSynthesisSupported()) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  
  return [...voices].sort((a, b) => {
    const aIsEn = a.lang.startsWith('en');
    const bIsEn = b.lang.startsWith('en');
    if (aIsEn && !bIsEn) return -1;
    if (!aIsEn && bIsEn) return 1;
    
    // Prefer Google, Microsoft Natural, Apple, Samantha, Daniel
    const isHighQuality = (v: SpeechSynthesisVoice) =>
      v.name.includes('Natural') ||
      v.name.includes('Google') ||
      v.name.includes('Premium') ||
      v.name.includes('Samantha') ||
      v.name.includes('Daniel') ||
      v.name.includes('Alex');

    const aHQ = isHighQuality(a);
    const bHQ = isHighQuality(b);
    if (aHQ && !bHQ) return -1;
    if (!aHQ && bHQ) return 1;

    return a.name.localeCompare(b.name);
  });
}

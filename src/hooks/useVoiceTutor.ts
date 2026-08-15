import { useState, useEffect, useRef, useCallback } from 'react';
import { SkillLevel } from '../types';
import {
  VoiceSettings,
  VoiceRecognitionStatus,
  VoiceSpeakingStatus,
  ActiveVoiceTrack,
} from '../types/voice';
import {
  loadSavedVoiceSettings,
  saveVoiceSettingsToStorage,
  stripCodeAndMarkdownForSpeech,
  getRateForLevel,
  getPitchForLevel,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  getPreferredVoices,
} from '../utils/voiceUtils';

interface UseVoiceTutorProps {
  currentLevel?: SkillLevel;
}

export function useVoiceTutor({ currentLevel = 'Beginner' }: UseVoiceTutorProps = {}) {
  // Voice preferences
  const [settings, setSettings] = useState<VoiceSettings>(() => loadSavedVoiceSettings());
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  // Speech Recognition (STT) state
  const [recognitionStatus, setRecognitionStatus] = useState<VoiceRecognitionStatus>('idle');
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [sttError, setSttError] = useState<string | null>(null);

  // Speech Synthesis (TTS) state
  const [speakingStatus, setSpeakingStatus] = useState<VoiceSpeakingStatus>('idle');
  const [activeTrack, setActiveTrack] = useState<ActiveVoiceTrack | null>(null);

  // Refs
  const recognitionRef = useRef<any>(null);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const onResultCallbackRef = useRef<((text: string) => void) | null>(null);
  const levelRef = useRef<SkillLevel>(currentLevel);

  useEffect(() => {
    levelRef.current = currentLevel;
  }, [currentLevel]);

  // Load voices dynamically (handle Chrome asynchronous getVoices)
  useEffect(() => {
    if (!isSpeechSynthesisSupported()) return;

    const updateVoices = () => {
      const voices = getPreferredVoices();
      setAvailableVoices(voices);
    };

    updateVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }

    return () => {
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  // Save settings when modified
  const updateSettings = useCallback((partial: Partial<VoiceSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...partial };
      saveVoiceSettingsToStorage(updated);
      return updated;
    });
  }, []);

  // ==========================================
  // SPEECH-TO-TEXT (STT)
  // ==========================================
  const startListening = useCallback(
    (onResult?: (text: string) => void) => {
      setSttError(null);
      setInterimTranscript('');

      if (!isSpeechRecognitionSupported()) {
        setRecognitionStatus('unsupported');
        setSttError('Voice input is not supported in this browser. You can type your question instead.');
        return;
      }

      // Stop any active AI speech output when user starts speaking
      if (speakingStatus === 'speaking' || speakingStatus === 'paused') {
        window.speechSynthesis.cancel();
        setSpeakingStatus('idle');
        setActiveTrack(null);
      }

      // Cleanup existing recognition instance
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }

      try {
        const SpeechRecognition =
          (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        recognition.maxAlternatives = 1;

        onResultCallbackRef.current = onResult || null;

        recognition.onstart = () => {
          setRecognitionStatus('listening');
          setSttError(null);
        };

        recognition.onresult = (event: any) => {
          let interim = '';
          let final = '';

          for (let i = event.resultIndex; i < event.results.length; ++i) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              final += transcript;
            } else {
              interim += transcript;
            }
          }

          if (interim) {
            setInterimTranscript(interim);
          }

          if (final.trim()) {
            setInterimTranscript('');
            setRecognitionStatus('processing');
            if (onResultCallbackRef.current) {
              onResultCallbackRef.current(final.trim());
            }
          }
        };

        recognition.onerror = (event: any) => {
          console.warn('Speech recognition event error:', event.error);
          setRecognitionStatus('error');

          switch (event.error) {
            case 'not-allowed':
            case 'service-not-allowed':
              setSttError('Microphone permission is required for voice input. Please allow microphone access in your browser.');
              break;
            case 'no-speech':
              setSttError('Could not understand the speech. Please try speaking again.');
              break;
            case 'audio-capture':
              setSttError('No microphone was detected on your device.');
              break;
            case 'network':
              setSttError('Network connectivity issue during voice recognition.');
              break;
            default:
              setSttError(`Voice error (${event.error}). Please try again.`);
          }
        };

        recognition.onend = () => {
          setRecognitionStatus('idle');
          setInterimTranscript('');
        };

        recognitionRef.current = recognition;
        recognition.start();
      } catch (err: any) {
        console.error('Failed to start speech recognition:', err);
        setRecognitionStatus('error');
        setSttError('Could not start voice recognition. Please verify microphone permissions.');
      }
    },
    [speakingStatus]
  );

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    setRecognitionStatus('idle');
    setInterimTranscript('');
  }, []);

  // ==========================================
  // TEXT-TO-SPEECH (TTS)
  // ==========================================
  const stopSpeaking = useCallback(() => {
    if (!isSpeechSynthesisSupported()) return;
    window.speechSynthesis.cancel();
    currentUtteranceRef.current = null;
    setSpeakingStatus('idle');
    setActiveTrack(null);
  }, []);

  const pauseSpeaking = useCallback(() => {
    if (!isSpeechSynthesisSupported()) return;
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      setSpeakingStatus('paused');
    }
  }, []);

  const resumeSpeaking = useCallback(() => {
    if (!isSpeechSynthesisSupported()) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setSpeakingStatus('speaking');
    }
  }, []);

  const speak = useCallback(
    (
      text: string,
      title = 'AI Tutor Explanation',
      trackId?: string,
      customLevel?: SkillLevel
    ) => {
      if (!isSpeechSynthesisSupported()) {
        console.warn('Speech synthesis is not supported in this environment.');
        return;
      }

      const effectiveLevel = customLevel || levelRef.current || 'Beginner';
      const cleanText = stripCodeAndMarkdownForSpeech(text);

      if (!cleanText.trim()) {
        console.warn('No spoken text after stripping code blocks.');
        return;
      }

      // Cancel current playback
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(cleanText);

      // Select preferred voice
      const voices = window.speechSynthesis.getVoices();
      if (settings.voiceURI) {
        const found = voices.find((v) => v.voiceURI === settings.voiceURI);
        if (found) utterance.voice = found;
      } else if (voices.length > 0) {
        // Default to best English voice if available
        const enVoice = voices.find((v) => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Daniel')));
        if (enVoice) {
          utterance.voice = enVoice;
        } else {
          const anyEn = voices.find((v) => v.lang.startsWith('en'));
          if (anyEn) utterance.voice = anyEn;
        }
      }

      // Apply Level-based rate & pitch and keep sound volume high
      const rate = getRateForLevel(effectiveLevel, settings.speedPreset);
      const pitch = getPitchForLevel(effectiveLevel, settings.pitch);
      const volume = typeof settings.volume === 'number' ? settings.volume : 1.0;

      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = volume; // High sound volume (1.0 = 100% max clarity)
      utterance.lang = 'en-US';

      utterance.onstart = () => {
        setSpeakingStatus('speaking');
        setActiveTrack({
          id: trackId || `track-${Date.now()}`,
          title,
          rawText: text,
          cleanText,
          level: effectiveLevel,
        });
      };

      utterance.onpause = () => {
        setSpeakingStatus('paused');
      };

      utterance.onresume = () => {
        setSpeakingStatus('speaking');
      };

      utterance.onend = () => {
        setSpeakingStatus('idle');
        setActiveTrack(null);
        currentUtteranceRef.current = null;
      };

      utterance.onerror = (e) => {
        console.warn('Speech synthesis error event:', e);
        setSpeakingStatus('idle');
        setActiveTrack(null);
        currentUtteranceRef.current = null;
      };

      currentUtteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [settings]
  );

  const togglePlayPause = useCallback(
    (
      text: string,
      title = 'AI Tutor Explanation',
      trackId?: string,
      customLevel?: SkillLevel
    ) => {
      if (activeTrack && activeTrack.id === trackId) {
        if (speakingStatus === 'speaking') {
          pauseSpeaking();
          return;
        }
        if (speakingStatus === 'paused') {
          resumeSpeaking();
          return;
        }
      }
      speak(text, title, trackId, customLevel);
    },
    [activeTrack, speakingStatus, pauseSpeaking, resumeSpeaking, speak]
  );

  const testVoice = useCallback(
    (sampleText?: string) => {
      const level = levelRef.current || 'Beginner';
      const defaultSample =
        level === 'Beginner'
          ? `Hello! I am your AI Tutor. At the beginner level, I break down programming concepts into simple, friendly everyday steps.`
          : level === 'Intermediate'
          ? `Hello! I am your AI Tutor. At the intermediate level, we focus on practical patterns, data structures, and idiomatic code.`
          : `Hello! I am your AI Tutor. At the advanced level, we explore algorithmic complexity, memory locality, and system optimization.`;

      speak(sampleText || defaultSample, 'Voice Sample', 'test-sample', level);
    },
    [speak]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return {
    settings,
    updateSettings,
    availableVoices,
    // STT
    recognitionStatus,
    interimTranscript,
    sttError,
    startListening,
    stopListening,
    clearSttError: () => setSttError(null),
    isSttSupported: isSpeechRecognitionSupported(),
    // TTS
    speakingStatus,
    activeTrack,
    speak,
    pauseSpeaking,
    resumeSpeaking,
    stopSpeaking,
    togglePlayPause,
    testVoice,
    isTtsSupported: isSpeechSynthesisSupported(),
  };
}

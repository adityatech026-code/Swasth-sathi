import { LanguageCode } from '../types/health';
import { getLanguageOption } from '../data/languages';

/**
 * Speech Adapter Architecture.
 * Uses Browser Web Speech API (SpeechRecognition + speechSynthesis) when supported.
 * Commits interim speech if stopped manually, matches regional Indian TTS voices,
 * and provides clean adapter interfaces for future VOSK or Google Cloud Speech-to-Text.
 */

export interface SpeechProviderAdapter {
  name: string;
  isSupported(): boolean;
  startListening(
    language: LanguageCode,
    onResult: (transcript: string, isFinal: boolean) => void,
    onError: (message: string) => void,
    onEnd: () => void
  ): void;
  stopListening(): void;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}

class BrowserSpeechAdapter implements SpeechProviderAdapter {
  name = 'Browser Web SpeechRecognition';
  private recognition: SpeechRecognitionInstance | null = null;
  private lastInterim = '';
  private committedFinal = false;

  private getConstructor(): (new () => SpeechRecognitionInstance) | null {
    if (typeof window === 'undefined') return null;
    const win = window as any;
    return win.SpeechRecognition || win.webkitSpeechRecognition || null;
  }

  isSupported(): boolean {
    return Boolean(this.getConstructor());
  }

  startListening(
    language: LanguageCode,
    onResult: (transcript: string, isFinal: boolean) => void,
    onError: (message: string) => void,
    onEnd: () => void
  ): void {
    const Ctor = this.getConstructor();
    if (!Ctor) {
      onError('Speech recognition is not supported in this browser. Please use Chrome/Edge or type below.');
      onEnd();
      return;
    }

    try {
      this.stopListening();
      this.lastInterim = '';
      this.committedFinal = false;

      const rec = new Ctor();
      rec.lang = getLanguageOption(language).bcp47;
      rec.interimResults = true;
      rec.continuous = true;
      rec.maxAlternatives = 1;

      rec.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const chunk = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += chunk + ' ';
          } else {
            interimTranscript += chunk;
          }
        }
        if (finalTranscript.trim()) {
          this.committedFinal = true;
          this.lastInterim = '';
          onResult(finalTranscript.trim(), true);
        } else if (interimTranscript.trim()) {
          this.lastInterim = interimTranscript.trim();
          onResult(this.lastInterim, false);
        }
      };

      rec.onerror = (event: any) => {
        if (event.error === 'aborted') return;
        const msg =
          event.error === 'not-allowed'
            ? 'Microphone permission denied. Please allow mic access in browser settings or use the text/icon buttons.'
            : event.error === 'no-speech'
            ? 'No speech detected. Please speak closer to the mic or tap a symptom icon below.'
            : event.error === 'audio-capture'
            ? 'No microphone found. Please check your mic or use the text/icon buttons.'
            : `Voice capture notice (${event.error || 'unavailable'}). You can also type or tap symptom icons below.`;
        onError(msg);
      };

      rec.onend = () => {
        if (!this.committedFinal && this.lastInterim) {
          const fallbackText = this.lastInterim;
          this.lastInterim = '';
          this.committedFinal = true;
          onResult(fallbackText, true);
        }
        this.recognition = null;
        onEnd();
      };

      this.recognition = rec;
      rec.start();
    } catch {
      onError('Unable to start microphone. Please use the text input or symptom icons below.');
      onEnd();
    }
  }

  stopListening(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {
        // Ignore stop errors if already ended
      }
      this.recognition = null;
    }
  }
}

export class ExternalSpeechAdapterStub implements SpeechProviderAdapter {
  constructor(public name: string) {}
  isSupported(): boolean {
    return false;
  }
  startListening(
    _language: LanguageCode,
    _onResult: (transcript: string, isFinal: boolean) => void,
    onError: (message: string) => void,
    onEnd: () => void
  ): void {
    onError(`${this.name} is not connected in this demo. Falling back to Browser Speech or Text.`);
    onEnd();
  }
  stopListening(): void {}
}

export const browserSpeechAdapter = new BrowserSpeechAdapter();

export function speakText(
  text: string,
  language: LanguageCode,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    const bcp47 = getLanguageOption(language).bcp47;
    const baseLang = bcp47.split('-')[0].toLowerCase();
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === bcp47.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(baseLang)) ||
      voices.find((v) => v.lang.toLowerCase().includes('in'));

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = bcp47;
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

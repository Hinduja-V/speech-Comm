import { Language } from '../types';

class AudioService {
  private synthesis: SpeechSynthesis;

  constructor() {
    this.synthesis = window.speechSynthesis;
  }

  speak(text: string, lang: Language, rate: number = 0.9) {
    if (!this.synthesis) return;

    // Cancel existing speech
    this.synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Map internal lang codes to BCP 47 language tags
    let langTag = 'en-US';
    if (lang === Language.TAMIL) langTag = 'ta-IN';
    if (lang === Language.HINDI) langTag = 'hi-IN';

    utterance.lang = langTag;
    utterance.rate = rate; // Use custom rate
    utterance.pitch = 1.1; // Slightly higher pitch for friendliness

    // Try to find a specific voice if available
    const voices = this.synthesis.getVoices();
    const voice = voices.find(v => v.lang === langTag);
    if (voice) {
      utterance.voice = voice;
    }

    this.synthesis.speak(utterance);
  }

  playSuccessSound() {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'sine';
    // Play a happy arpeggio C-E-G
    const now = ctx.currentTime;
    
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
    osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
    
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    
    osc.start(now);
    osc.stop(now + 0.5);
  }

  playErrorSound() {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'sawtooth';
    const now = ctx.currentTime;
    
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.linearRampToValueAtTime(100, now + 0.3);
    
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.3);
    
    osc.start(now);
    osc.stop(now + 0.3);
  }
}

export const audioService = new AudioService();

import { Language } from '../types';

// Augment window to support SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

class SpeechService {
  private recognition: any;
  private isListening: boolean = false;

  constructor() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false; // We want short phrases, not dictation
      this.recognition.interimResults = true; // CHANGED: Enable real-time text
      this.recognition.maxAlternatives = 1;
    }
  }

  public isSupported(): boolean {
    return !!this.recognition;
  }

  public listen(
      language: Language, 
      onInterimResult?: (text: string) => void
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.recognition) {
        reject("Speech recognition not supported");
        return;
      }

      if (this.isListening) {
        try {
            this.recognition.stop();
        } catch(e) {
            // Ignore stop errors
        }
        this.isListening = false;
      }

      // Map internal Language enum to BCP 47 tags
      let langTag = 'en-US';
      if (language === Language.TAMIL) langTag = 'ta-IN';
      if (language === Language.HINDI) langTag = 'hi-IN';

      this.recognition.lang = langTag;
      
      let finalTranscript = '';
      let latestInterim = ''; // Track interim to use as fallback if stopped early

      const errorHandler = (event: any) => {
        // If we have a fallback, don't error out immediately on 'no-speech' if we stopped manually, 
        // but 'error' event usually implies failure. 
        // We let onend handle the final decision if possible, but some errors abort immediately.
        if (event.error === 'no-speech') {
            // Ignore here, let onend handle checking transcripts
            return;
        }
        this.isListening = false;
        reject(event.error || 'unknown-error');
      };

      this.recognition.onstart = () => {
        this.isListening = true;
      };

      this.recognition.onresult = (event: any) => {
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
                finalTranscript += transcript;
            } else {
                interimTranscript += transcript;
            }
        }

        if (interimTranscript) {
            latestInterim = interimTranscript;
        }

        // Send interim text to UI for "Google-like" real-time feedback
        if (onInterimResult && interimTranscript) {
            onInterimResult(interimTranscript);
        }
        
        // If we have a final result, we're done with this turn
        if (finalTranscript) {
             this.recognition.stop();
             this.isListening = false;
             resolve(finalTranscript);
        }
      };

      this.recognition.onerror = errorHandler;

      this.recognition.onend = () => {
        this.isListening = false;
        
        if (finalTranscript) {
            resolve(finalTranscript);
        } else if (latestInterim) {
            // Fallback: If we had interim results but stopped/timed out before finalizing
            resolve(latestInterim);
        } else {
            // Truly no speech detected
            reject('no-speech');
        }
      };

      try {
        this.recognition.start();
      } catch (e: any) {
        if (e.name === 'NotAllowedError' || e.name === 'SecurityError') {
             reject('not-allowed');
        } else if (e.name === 'InvalidStateError') {
             // Already started? Try stopping and starting or just reject busy
             this.recognition.stop();
             reject('busy'); 
        } else {
             reject(e);
        }
      }
    });
  }

  public stop() {
      if(this.recognition && this.isListening) {
          this.recognition.stop();
          this.isListening = false;
      }
  }

  // Calculate similarity score (0-100) using Levenshtein distance
  public calculateScore(spoken: string, target: string): number {
    if (!spoken || !target) return 0;
    
    const s1 = spoken.toLowerCase().trim();
    const s2 = target.toLowerCase().trim();
    
    // Exact match
    if (s1 === s2) return 100;
    
    // Calculate Levenshtein Distance
    const distance = this.levenshteinDistance(s1, s2);
    const maxLength = Math.max(s1.length, s2.length);
    
    if (maxLength === 0) return 0;

    // Base similarity percentage
    let similarity = (1 - distance / maxLength) * 100;

    // --- Heuristic Bonuses ---
    
    // Bonus for same starting letter (helps with confidence)
    if (s1[0] === s2[0]) {
        similarity += 5;
    }

    // Bonus if phonetic sounds are close (simple length proximity check + partial match)
    // If words are very short (<4 chars), Levenshtein is harsh (1 error = 25-50% drop).
    // Adjust slightly for short words if they share characters.
    if (maxLength <= 4 && distance === 1) {
        similarity += 10;
    }

    return Math.min(100, Math.max(0, Math.round(similarity)));
  }

  private levenshteinDistance(a: string, b: string): number {
    const matrix = [];

    for (let i = 0; i <= b.length; i++) {
      matrix[i] = [i];
    }

    for (let j = 0; j <= a.length; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= b.length; i++) {
      for (let j = 1; j <= a.length; j++) {
        if (b.charAt(i - 1) === a.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1, // substitution
            Math.min(
              matrix[i][j - 1] + 1, // insertion
              matrix[i - 1][j] + 1 // deletion
            )
          );
        }
      }
    }

    return matrix[b.length][a.length];
  }
}

export const speechService = new SpeechService();

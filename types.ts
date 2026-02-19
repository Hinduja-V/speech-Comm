
export enum Language {
  ENGLISH = 'en',
  TAMIL = 'ta',
  HINDI = 'hi',
}

export enum View {
  LANGUAGE_SELECT = 'LANGUAGE_SELECT',
  HOME = 'HOME',
  GAME = 'GAME',
  DASHBOARD = 'DASHBOARD',
  SPEECH_PRACTICE = 'SPEECH_PRACTICE',
  APHASIA = 'APHASIA',
  STUTTERING = 'STUTTERING',
  CHAINING = 'CHAINING',
  ORAL_MOTOR = 'ORAL_MOTOR',
  SENTENCE_BUILDER = 'SENTENCE_BUILDER',
  COMM_BOARD = 'COMM_BOARD',
  MUSIC = 'MUSIC',
  SKETCH = 'SKETCH',
  MOTIVATOR = 'MOTIVATOR',
  PROGRESS = 'PROGRESS',
}

export interface Translation {
  [key: string]: {
    en: string;
    ta: string;
    hi: string;
  };
}

export interface GameItem {
  id: string;
  image: string; // URL or emoji
  color?: string;
  names: {
    en: string;
    ta: string;
    hi: string;
  };
  spelling: {
    en: string[];
    ta: string[];
    hi: string[];
  };
}

export interface SessionData {
  id: string;
  date: string;
  word: string;
  spoken: string;
  correct: boolean;
}

export interface CaregiverSettings {
  password?: string;
  goal?: string;
  customWords?: string[];
}

export interface UserProgress {
  stars: number;
  levelsUnlocked: number;
  badges: string[];
  categoryStrengths: Record<string, number>; // Category -> Score
  // New metrics
  totalSessions: number;
  dailyStreak: number;
  accuracy: number;
  therapyProgress: {
    oralMotor: number;
    stuttering: number;
    chaining: number;
    aphasia: number;
  };
  caregiverSettings: CaregiverSettings;
  history: SessionData[];
}

export interface MotivationConfig {
  show: boolean;
  quote: string;
  video_search: string;
}

export interface AIAnalysisResult {
  predicted_text: string;
  score: number;
  rating: string;
  mistakes: string[];
  syllables: string[];
  teach_mode: boolean;
  message: string; // Previously 'tip'
  next_action: "next" | "retry" | "teach"; // Previously 'action'
  motivation: MotivationConfig;
}

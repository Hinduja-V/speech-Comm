
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Star, 
  Sparkles, 
  Mic, 
  Zap, 
  Clapperboard, 
  ChevronLeft,
  Trophy,
  Crown,
  ThumbsUp
} from 'lucide-react';
import { UserProgress } from '../types';
import { audioService } from '../services/audioService';
import Confetti from './Confetti';

interface Props {
  progress: UserProgress;
  onUpdateProgress: (starsToAdd: number) => void;
  onBack: () => void;
}

interface AIResponse {
  quote: string;
  cheer: string;
  stars: number;
  animation: 'sparkle' | 'firework' | 'heart';
}

export const AIMotivator: React.FC<Props> = ({ progress, onUpdateProgress, onBack }) => {
  const [aiResponse, setAIResponse] = useState<AIResponse | null>(null);
  const [waitingForClap, setWaitingForClap] = useState(false);
  const [clapCount, setClapCount] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [micPermission, setMicPermission] = useState<boolean | null>(null);

  // Audio Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastClapTime = useRef<number>(0);
  
  // Quotes Data
  const aiQuotes: AIResponse[] = [
    {
      quote: "You are stronger than you think! 💪",
      cheer: "I believe in you! Keep shining! ✨",
      stars: 1,
      animation: 'sparkle'
    },
    {
      quote: "Every small step counts! 🚀",
      cheer: "You're doing amazing! One more try! 🌟",
      stars: 2,
      animation: 'firework'
    },
    {
      quote: "Your voice matters! 🗣️",
      cheer: "Speak loud and proud! I'm cheering for you! 🎉",
      stars: 3,
      animation: 'heart'
    },
    {
      quote: "Mistakes help you grow! 🌱",
      cheer: "Every try makes you better! You're unstoppable! 🔥",
      stars: 1,
      animation: 'sparkle'
    }
  ];

  const initAudio = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      analyserRef.current.smoothingTimeConstant = 0.3;
      
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);
      
      dataArrayRef.current = new Uint8Array(analyserRef.current.frequencyBinCount);
      setMicPermission(true);
      detectClap();
    } catch (e) {
      console.error("Mic denied", e);
      setMicPermission(false);
    }
  };

  const detectClap = () => {
    if (!analyserRef.current || !dataArrayRef.current) return;
    
    analyserRef.current.getByteFrequencyData(dataArrayRef.current);
    
    // Calculate average volume
    let sum = 0;
    for(let i = 0; i < dataArrayRef.current.length; i++) {
        sum += dataArrayRef.current[i];
    }
    const average = sum / dataArrayRef.current.length;

    // Clap Detection Threshold (adjustable)
    const CLAP_THRESHOLD = 50; 
    const now = Date.now();

    if (average > CLAP_THRESHOLD) {
        // Debounce claps (prevent echo counting as multiple)
        if (now - lastClapTime.current > 400) { 
            handleClapDetected();
            lastClapTime.current = now;
        }
    }

    if (waitingForClap) {
        animationFrameRef.current = requestAnimationFrame(detectClap);
    }
  };

  // Start listening when waitingForClap changes
  useEffect(() => {
    if (waitingForClap) {
        if (!audioContextRef.current) {
            initAudio();
        } else {
            detectClap();
        }
    } else {
        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
        }
    }
    return () => {
        if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [waitingForClap]);

  const getNextAIResponse = useCallback(() => {
    const randomResponse = aiQuotes[Math.floor(Math.random() * aiQuotes.length)];
    setAIResponse(randomResponse);
    setWaitingForClap(true);
    setClapCount(0);
    
    // Timeout if no claps detected after 15s
    setTimeout(() => {
        setWaitingForClap(prev => {
            if (prev) return false; 
            return prev;
        });
    }, 15000);
  }, []);

  // Initial Load
  useEffect(() => {
    getNextAIResponse();
  }, [getNextAIResponse]);

  const handleClapDetected = () => {
      setClapCount(prev => {
          const newCount = prev + 1;
          if (newCount >= 2) {
             // Success on 2nd clap (state update needs to happen outside this render cycle check effectively, but here we force the success logic)
             setTimeout(() => handleClapSuccess(), 100);
             return 2;
          }
          return newCount;
      });
  };

  const handleClapSuccess = () => {
      setWaitingForClap(false);
      setShowCelebration(true);
      
      if (aiResponse) {
          onUpdateProgress(aiResponse.stars);
          audioService.speak(aiResponse.cheer, 'en' as any); // Force EN/Auto for now
      }

      audioService.playSuccessSound();

      setTimeout(() => {
          setShowCelebration(false);
          // Auto load next after a delay? Or let user click? Let's let user click for now
      }, 4000);
  };

  // Achievements Data
  const achievements = [
      { emoji: '🌟', label: 'First Clap', unlocked: progress.stars >= 1 },
      { emoji: '⭐', label: '10 Cheers', unlocked: progress.stars >= 10 },
      { emoji: '🏆', label: 'Clap Master', unlocked: progress.stars >= 25 },
      { emoji: '💎', label: 'AI Bestie', unlocked: progress.stars >= 50 },
  ];

  return (
    <div className="min-h-screen bg-indigo-50 pb-20 font-sans relative overflow-hidden">
      {showCelebration && <Confetti />}

      {/* Header */}
      <div className="p-4 flex items-center gap-4 bg-white/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-100">
            <ChevronLeft className="text-gray-600" />
        </button>
        <h1 className="text-xl font-black text-indigo-900">AI Motivator</h1>
      </div>

      <div className="p-6 max-w-lg mx-auto space-y-8">
        
        {/* Avatar Section */}
        <div className="flex flex-col items-center relative">
             <div className="w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center shadow-lg border-4 border-white relative">
                 <div className="relative z-10">
                     {/* CSS Face */}
                     <div className="flex gap-4 mb-2">
                         <div className="w-4 h-4 bg-indigo-600 rounded-full animate-blink" />
                         <div className="w-4 h-4 bg-indigo-600 rounded-full animate-blink" style={{ animationDelay: '0.1s' }} />
                     </div>
                     <div className="w-10 h-4 border-b-4 border-indigo-600 rounded-[50%] mx-auto" />
                 </div>
                 
                 {/* Glow effect when waiting */}
                 {waitingForClap && (
                     <div className="absolute inset-0 bg-indigo-400 rounded-full opacity-20 animate-ping" />
                 )}
             </div>
             
             <div className="mt-4 bg-white px-4 py-1 rounded-full shadow-sm border border-indigo-100">
                 <span className="font-bold text-indigo-600 text-sm">🤖 Coach Maya</span>
             </div>

             {/* Clap Status Bubble */}
             {waitingForClap && (
                 <div className="absolute -right-2 top-0 bg-yellow-400 text-yellow-900 px-3 py-1.5 rounded-xl shadow-lg animate-bounce z-20 flex items-center gap-2">
                     <Clapperboard size={16} />
                     <span className="font-bold text-xs">
                        {clapCount === 0 ? "Clap twice!" : "One more!"}
                     </span>
                 </div>
             )}
        </div>

        {/* Quote Card */}
        <div className={`bg-white rounded-3xl p-8 text-center shadow-xl border-4 border-white transition-all duration-500 transform ${waitingForClap ? 'scale-100' : 'scale-95 opacity-90'}`}>
             <div className="flex justify-center items-center gap-2 text-yellow-500 mb-4 opacity-80">
                 <Sparkles size={16} />
                 <span className="text-xs font-black uppercase tracking-widest">Daily Wisdom</span>
                 <Sparkles size={16} />
             </div>
             
             {aiResponse ? (
                 <>
                    <h2 className="text-2xl font-black text-gray-800 mb-4 leading-tight">
                        "{aiResponse.quote}"
                    </h2>
                    <p className={`text-lg font-bold transition-all duration-500 ${showCelebration ? 'text-indigo-600 scale-110' : 'text-gray-400'}`}>
                        {showCelebration ? aiResponse.cheer : "..."}
                    </p>
                 </>
             ) : (
                 <p className="text-gray-400 font-bold animate-pulse">Thinking...</p>
             )}
        </div>

        {/* Stats Row */}
        <div className="flex gap-4">
            <div className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-indigo-50 flex flex-col items-center">
                <span className="text-3xl font-black text-yellow-400 mb-1">{progress.stars}</span>
                <span className="text-xs font-bold text-gray-400 uppercase">Stars</span>
            </div>
            <div className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-indigo-50 flex flex-col items-center">
                <span className="text-3xl font-black text-orange-500 mb-1">{progress.dailyStreak}</span>
                <span className="text-xs font-bold text-gray-400 uppercase">Streak</span>
            </div>
        </div>

        {/* Interaction Area */}
        {waitingForClap ? (
            <div className="bg-indigo-600 rounded-3xl p-6 text-center text-white shadow-lg shadow-indigo-200">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <Mic size={32} />
                </div>
                <h3 className="text-xl font-bold mb-1">Listening for Claps!</h3>
                <p className="text-indigo-200 text-sm mb-4">Make a loud noise or clap your hands 👏</p>
                
                {/* Fallback button if mic fails or user prefers tapping */}
                <button 
                    onClick={() => handleClapDetected()}
                    className="bg-white text-indigo-600 px-6 py-2 rounded-full font-bold text-sm hover:bg-indigo-50 active:scale-95 transition-all"
                >
                    Tap to simulate Clap 👏
                </button>
            </div>
        ) : (
            <button 
                onClick={getNextAIResponse}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-3xl font-black text-lg shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
                <Zap fill="currentColor" /> New Motivation
            </button>
        )}

        {/* Achievements Scroller */}
        <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 px-2">Achievements</h3>
            <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar">
                {achievements.map((item, i) => (
                    <div 
                        key={i} 
                        className={`min-w-[100px] p-4 rounded-2xl flex flex-col items-center border-2 transition-all ${item.unlocked ? 'bg-white border-yellow-200 shadow-sm' : 'bg-gray-100 border-transparent opacity-50 grayscale'}`}
                    >
                        <span className="text-3xl mb-2">{item.emoji}</span>
                        <span className="text-[10px] font-bold text-gray-500 uppercase text-center">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>

      </div>

      {/* Clap Feedback Float */}
      {clapCount > 0 && (
          <div className="fixed top-1/2 right-4 transform -translate-y-1/2 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full font-black shadow-xl animate-bounce z-50">
              👏 {clapCount}/2
          </div>
      )}

      <style>{`
        @keyframes blink {
            0%, 90%, 100% { transform: scaleY(1); }
            95% { transform: scaleY(0.1); }
        }
        .animate-blink {
            animation: blink 3s infinite;
        }
      `}</style>
    </div>
  );
};

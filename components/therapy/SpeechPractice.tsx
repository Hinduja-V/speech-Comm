
import React, { useState } from 'react';
import { Mic, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { speechService } from '../../services/speechService';
import { audioService } from '../../services/audioService';
import { Language } from '../../types';

export const SpeechPractice: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [spoken, setSpoken] = useState('');
  const [wordIndex, setWordIndex] = useState(0);

  // Hardcoded simple list for now, ideally passed in props
  const words = [
    { en: 'Apple', emoji: '🍎' },
    { en: 'Ball', emoji: '⚽' },
    { en: 'Cat', emoji: '🐱' },
    { en: 'Dog', emoji: '🐶' }
  ];

  const currentWord = words[wordIndex];

  const toggleListen = async () => {
    if (isListening) {
      speechService.stop();
      setIsListening(false);
      return;
    }

    setIsListening(true);
    setFeedback('Listening...');
    setSpoken('');

    try {
      const result = await speechService.listen(Language.ENGLISH); // Defaulting to EN for demo
      setSpoken(result);
      setIsListening(false);
      
      const score = speechService.calculateScore(result, currentWord.en);
      if (score > 60) {
          setFeedback('Great Job! 🎉');
          audioService.playSuccessSound();
      } else {
          setFeedback('Try Again!');
      }
    } catch (e) {
      setIsListening(false);
      setFeedback('Tap mic to try again');
    }
  };

  const nextWord = () => {
      setWordIndex((prev) => (prev + 1) % words.length);
      setSpoken('');
      setFeedback(null);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 bg-pink-50 rounded-3xl">
       <div className="bg-white p-10 rounded-full shadow-lg mb-6 text-8xl">
           {currentWord.emoji}
       </div>
       <h2 className="text-4xl font-black text-gray-800 mb-2">{currentWord.en}</h2>
       
       <button onClick={() => audioService.speak(currentWord.en, Language.ENGLISH)} className="text-blue-500 font-bold mb-8 flex items-center gap-2">
           Tap to hear 🔊
       </button>

       {feedback && (
           <div className={`mb-6 font-bold text-lg animate-pop ${feedback.includes('Great') ? 'text-green-600' : 'text-orange-500'}`}>
               {feedback}
           </div>
       )}

       {spoken && <p className="text-gray-400 font-bold mb-6">I heard: "{spoken}"</p>}

       <div className="flex gap-4">
           <button 
                onClick={toggleListen}
                className={`w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-pink-500 text-white hover:scale-110'}`}
           >
               <Mic size={32} />
           </button>
           <button onClick={nextWord} className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl text-gray-400 hover:text-gray-600">
               <RefreshCw size={32} />
           </button>
       </div>
    </div>
  );
};

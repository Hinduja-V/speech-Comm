
import React, { useState } from 'react';
import { PlayCircle, Trash2, Plus } from 'lucide-react';
import { audioService } from '../../services/audioService';
import { Language } from '../../types';

export const SentenceBuilder: React.FC = () => {
  const [sentence, setSentence] = useState<string[]>([]);
  
  const wordBank = {
      Subjects: ['I', 'You', 'The Cat', 'The Dog'],
      Verbs: ['eat', 'play', 'see', 'like'],
      Objects: ['apple', 'ball', 'water', 'food']
  };

  const addToSentence = (word: string) => {
      setSentence([...sentence, word]);
      audioService.speak(word, Language.ENGLISH);
  };

  const playFull = () => {
      audioService.speak(sentence.join(" "), Language.ENGLISH);
  };

  return (
    <div className="h-full flex flex-col bg-orange-50 rounded-3xl overflow-hidden">
        <div className="bg-white p-6 border-b border-orange-100 min-h-[150px] flex flex-col justify-between">
            <div className="flex flex-wrap gap-2">
                {sentence.map((word, i) => (
                    <span key={i} onClick={() => setSentence(sentence.filter((_, idx) => idx !== i))} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-lg font-bold text-lg cursor-pointer hover:bg-red-100">
                        {word}
                    </span>
                ))}
                {sentence.length === 0 && <span className="text-gray-400 font-bold">Tap words below to build a sentence</span>}
            </div>
            <div className="flex gap-3 justify-end mt-4">
                <button onClick={playFull} className="bg-green-500 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-sm active:scale-95">
                    <PlayCircle size={20} /> Play
                </button>
                <button onClick={() => setSentence([])} className="bg-red-100 text-red-500 px-4 py-2 rounded-xl font-bold flex items-center gap-2 active:scale-95">
                    <Trash2 size={20} /> Clear
                </button>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {Object.entries(wordBank).map(([category, words]) => (
                <div key={category}>
                    <h3 className="text-orange-800 font-black uppercase text-sm mb-2 px-1">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                        {words.map(word => (
                            <button 
                                key={word} 
                                onClick={() => addToSentence(word)}
                                className="bg-white border-b-4 border-orange-200 text-gray-700 px-4 py-3 rounded-xl font-bold active:border-b-0 active:translate-y-1 transition-all"
                            >
                                {word}
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};


import React, { useState } from 'react';
import { PlayCircle, Delete, Languages } from 'lucide-react';
import { Language } from '../../types';
import { audioService } from '../../services/audioService';

interface Props {
  language: Language;
}

export const CommunicationBoard: React.FC<Props> = ({ language }) => {
  const [sentence, setSentence] = useState<any[]>([]);
  const [category, setCategory] = useState('basic');

  const categories: Record<string, any[]> = {
    basic: [
      { emoji: '💧', en: 'Water', ta: 'தண்ணீர்', hi: 'पानी' },
      { emoji: '🍱', en: 'Food', ta: 'உணவு', hi: 'खाना' },
      { emoji: '🚽', en: 'Toilet', ta: 'கழிவறை', hi: 'शौचालय' },
      { emoji: '🤝', en: 'Help', ta: 'உதவி', hi: 'मदद' },
    ],
    feelings: [
      { emoji: '😊', en: 'Happy', ta: 'மகிழ்ச்சி', hi: 'खुश' },
      { emoji: '😢', en: 'Sad', ta: 'சோகம்', hi: 'दुखी' },
      { emoji: '😠', en: 'Angry', ta: 'கோபம்', hi: 'गुस्सा' },
      { emoji: '😴', en: 'Tired', ta: 'சோர்வு', hi: 'थका' },
    ],
    family: [
      { emoji: '👩', en: 'Mom', ta: 'அம்மா', hi: 'माँ' },
      { emoji: '👨', en: 'Dad', ta: 'அப்பா', hi: 'पिता' },
      { emoji: '🏠', en: 'Home', ta: 'வீடு', hi: 'घर' },
      { emoji: '🏫', en: 'School', ta: 'பள்ளி', hi: 'स्कूल' },
    ]
  };

  const handleItemClick = (item: any) => {
    const text = item[language] || item.en;
    audioService.speak(text, language);
    if (sentence.length < 5) {
      setSentence([...sentence, { ...item, text }]);
    }
  };

  const playSentence = async () => {
    for (const item of sentence) {
      audioService.speak(item.text, language);
      await new Promise(r => setTimeout(r, 800));
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 rounded-3xl overflow-hidden">
      {/* Sentence Strip */}
      <div className="bg-white p-4 border-b border-gray-200 flex gap-2">
        <div className="flex-1 bg-gray-100 rounded-xl p-2 flex items-center gap-2 overflow-x-auto min-h-[80px]">
          {sentence.length === 0 && <span className="text-gray-400 text-sm ml-2">Tap icons to build a sentence...</span>}
          {sentence.map((item, idx) => (
            <div key={idx} className="bg-white px-3 py-2 rounded-lg shadow-sm flex flex-col items-center min-w-[60px] animate-pop">
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-[10px] font-bold text-gray-600">{item.text}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
            <button onClick={playSentence} className="bg-green-500 text-white p-3 rounded-xl hover:bg-green-600 active:scale-95 transition-all">
                <PlayCircle size={24} />
            </button>
            <button onClick={() => setSentence([])} className="bg-red-100 text-red-500 p-3 rounded-xl hover:bg-red-200 active:scale-95 transition-all">
                <Delete size={24} />
            </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 p-4 overflow-x-auto bg-white border-b border-gray-100">
          {Object.keys(categories).map(cat => (
              <button 
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-bold capitalize transition-colors ${category === cat ? 'bg-teal-100 text-teal-700' : 'bg-gray-100 text-gray-500'}`}
              >
                  {cat}
              </button>
          ))}
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 gap-4 content-start">
        {categories[category].map((item, idx) => (
            <button
                key={idx}
                onClick={() => handleItemClick(item)}
                className="bg-white p-6 rounded-2xl shadow-sm border border-transparent hover:border-teal-200 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 active:scale-95"
            >
                <span className="text-5xl">{item.emoji}</span>
                <span className="font-bold text-gray-700">{item[language] || item.en}</span>
            </button>
        ))}
      </div>
    </div>
  );
};

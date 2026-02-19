import React from 'react';
import { Language } from '../types';
import { audioService } from '../services/audioService';

interface Props {
  onSelect: (lang: Language) => void;
}

const LanguageSelector: React.FC<Props> = ({ onSelect }) => {
  const languages = [
    { code: Language.ENGLISH, name: 'English', native: 'Hello', flag: '🇬🇧' },
    { code: Language.TAMIL, name: 'Tamil', native: 'வணக்கம்', flag: '🇮🇳' },
    { code: Language.HINDI, name: 'Hindi', native: 'नमस्ते', flag: '🇮🇳' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 to-blue-500 flex flex-col items-center justify-center p-6">
      <div className="bg-white/90 backdrop-blur-md p-8 md:p-12 rounded-[3rem] shadow-2xl w-full max-w-lg text-center border-8 border-white/50">
        <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-2 fun-font tracking-wide">
          TriLingual Tot
        </h1>
        <p className="text-gray-500 mb-8 font-bold text-lg">Pick your language to start!</p>
        
        <div className="space-y-4 w-full">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                audioService.speak(lang.native, lang.code);
                onSelect(lang.code);
              }}
              className="w-full bg-white hover:bg-yellow-50 active:bg-yellow-100 border-4 border-gray-100 hover:border-yellow-400 rounded-2xl p-4 flex items-center justify-between transition-all duration-200 group"
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl shadow-sm rounded-full bg-gray-50 w-12 h-12 flex items-center justify-center">{lang.flag}</span>
                <div className="text-left">
                  <p className="font-bold text-xl text-gray-800 group-hover:text-yellow-600 transition-colors">{lang.name}</p>
                  <p className="text-sm text-gray-400 font-medium">{lang.native}</p>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-yellow-400 flex items-center justify-center transition-colors">
                <span className="text-gray-400 group-hover:text-white font-bold">➜</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;

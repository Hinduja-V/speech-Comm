
import React from 'react';
import { Brain, Mic } from 'lucide-react';

export const AphasiaTherapy: React.FC = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-rose-50 rounded-3xl p-6">
        <h2 className="text-2xl font-black text-rose-800 mb-8 flex items-center gap-2">
            <Brain /> Naming Therapy
        </h2>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm mb-8">
            <span className="text-8xl">⏰</span>
        </div>

        <h3 className="text-2xl font-bold text-gray-800 mb-2">What is this?</h3>
        <p className="text-gray-500 font-medium mb-8">It tells time. It goes tic-toc.</p>

        <button className="bg-rose-500 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-rose-600 flex items-center gap-2">
            <Mic /> I know it!
        </button>
    </div>
  );
};

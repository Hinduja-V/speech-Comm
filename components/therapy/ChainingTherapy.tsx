
import React, { useState } from 'react';
import { Link, ArrowRight } from 'lucide-react';

export const ChainingTherapy: React.FC = () => {
  const [word, setWord] = useState('Banana');
  const [step, setStep] = useState(1);
  const parts = ['Ba', 'na', 'na'];

  return (
    <div className="h-full flex flex-col items-center justify-center bg-violet-50 rounded-3xl p-6">
        <h2 className="text-2xl font-black text-violet-800 mb-8 flex items-center gap-2">
            <Link /> Backward Chaining
        </h2>

        <div className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-sm text-center mb-8">
            <div className="text-4xl font-black text-gray-800 mb-4 tracking-wider">
                {parts.slice(parts.length - step).join("")}
            </div>
            <p className="text-gray-400 font-bold">Say it loud!</p>
        </div>

        <div className="flex gap-2">
             {[1, 2, 3].map(s => (
                 <div key={s} className={`w-3 h-3 rounded-full ${s <= step ? 'bg-violet-500' : 'bg-gray-300'}`} />
             ))}
        </div>

        <button 
            onClick={() => setStep(s => s < 3 ? s + 1 : 1)}
            className="mt-8 bg-violet-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg active:scale-95 transition-all"
        >
            Next Step <ArrowRight size={18} />
        </button>
    </div>
  );
};

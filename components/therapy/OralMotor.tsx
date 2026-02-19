
import React, { useState } from 'react';
import { Smile, ChevronRight } from 'lucide-react';

export const OralMotor: React.FC = () => {
  const [index, setIndex] = useState(0);
  
  const exercises = [
    { title: 'Big Smile', emoji: '😁', desc: 'Stretch your lips wide!', color: 'bg-yellow-100 text-yellow-600' },
    { title: 'Kiss Face', emoji: '😗', desc: 'Pucker your lips forward.', color: 'bg-pink-100 text-pink-600' },
    { title: 'Puff Cheeks', emoji: '🐡', desc: 'Hold air in your cheeks.', color: 'bg-blue-100 text-blue-600' },
    { title: 'Tongue Out', emoji: '😛', desc: 'Stick your tongue way out!', color: 'bg-red-100 text-red-600' },
  ];

  const ex = exercises[index];

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 bg-green-50 rounded-3xl text-center">
        <div className="mb-8">
            <h2 className="text-2xl font-black text-green-800 mb-1 flex items-center justify-center gap-2">
                <Smile /> Oral Motor
            </h2>
            <p className="text-green-600 text-sm font-bold opacity-70">Exercise {index + 1} of {exercises.length}</p>
        </div>

        <div className={`w-48 h-48 rounded-full ${ex.color} flex items-center justify-center text-9xl shadow-xl mb-8 animate-pop transition-all duration-500`}>
            {ex.emoji}
        </div>

        <h3 className="text-3xl font-black text-gray-800 mb-2">{ex.title}</h3>
        <p className="text-xl text-gray-500 font-medium mb-12">{ex.desc}</p>

        <button 
            onClick={() => setIndex((prev) => (prev + 1) % exercises.length)}
            className="bg-green-500 text-white px-8 py-4 rounded-full font-black text-lg shadow-lg hover:bg-green-600 active:scale-95 transition-all flex items-center gap-2"
        >
            Next Exercise <ChevronRight />
        </button>
    </div>
  );
};

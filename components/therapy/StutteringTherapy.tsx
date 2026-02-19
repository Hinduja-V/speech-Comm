
import React, { useState, useEffect } from 'react';
import { Wind } from 'lucide-react';

export const StutteringTherapy: React.FC = () => {
  const [phase, setPhase] = useState('Breathe In');
  const [size, setSize] = useState(150);
  
  useEffect(() => {
    const interval = setInterval(() => {
        setPhase(p => p === 'Breathe In' ? 'Breathe Out' : 'Breathe In');
        setSize(s => s === 150 ? 300 : 150);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-cyan-50 rounded-3xl p-6 text-center">
        <h2 className="text-2xl font-black text-cyan-800 mb-8 flex items-center gap-2">
            <Wind /> Breathing Pacer
        </h2>
        
        <div 
            className="rounded-full bg-cyan-400/20 border-4 border-cyan-400 flex items-center justify-center transition-all duration-[4000ms] ease-in-out mb-8 shadow-xl shadow-cyan-200"
            style={{ width: size, height: size }}
        >
            <span className="text-2xl font-black text-cyan-700">{phase}</span>
        </div>

        <p className="text-cyan-600 font-bold max-w-xs">
            Follow the circle size. Breathe deep to relax your speech muscles.
        </p>
    </div>
  );
};

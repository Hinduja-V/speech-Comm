
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Music, Volume2, CloudRain, Wind, Waves, Zap } from 'lucide-react';

interface Track {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  type: 'rain' | 'wind' | 'ocean' | 'drone';
}

const TRACKS: Track[] = [
  { id: 'rain', title: 'Brown Noise', icon: <CloudRain />, color: 'text-blue-600', bgColor: 'bg-blue-100', type: 'rain' },
  { id: 'wind', title: 'Pink Noise', icon: <Wind />, color: 'text-green-600', bgColor: 'bg-green-100', type: 'wind' },
  { id: 'ocean', title: 'Ocean Waves', icon: <Waves />, color: 'text-cyan-600', bgColor: 'bg-cyan-100', type: 'ocean' },
  { id: 'drone', title: 'Calm Drone', icon: <Zap />, color: 'text-purple-600', bgColor: 'bg-purple-100', type: 'drone' },
];

export const TherapyMusic: React.FC = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.5);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => stopSound();
  }, []);

  useEffect(() => {
      if (gainNodeRef.current) {
          gainNodeRef.current.gain.setTargetAtTime(volume, audioCtxRef.current?.currentTime || 0, 0.1);
      }
  }, [volume]);

  const initCtx = () => {
      if (!audioCtxRef.current) {
          audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume();
      }
  };

  const stopSound = () => {
      nodesRef.current.forEach(n => {
          try { n.disconnect(); } catch(e){}
      });
      nodesRef.current = [];
      setPlayingId(null);
  };

  const playTrack = (track: Track) => {
      if (playingId === track.id) {
          stopSound();
          return;
      }
      stopSound();
      initCtx();
      setPlayingId(track.id);
      
      const ctx = audioCtxRef.current!;
      const masterGain = ctx.createGain();
      masterGain.gain.value = volume;
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;
      nodesRef.current.push(masterGain);

      const bufferSize = 4096;

      if (track.type === 'rain' || track.type === 'wind' || track.type === 'ocean') {
          const node = ctx.createScriptProcessor(bufferSize, 1, 1);
          node.onaudioprocess = (e) => {
              const output = e.outputBuffer.getChannelData(0);
              for (let i = 0; i < bufferSize; i++) {
                  const white = Math.random() * 2 - 1;
                  output[i] = (lastOut + (0.02 * white)) / 1.02;
                  lastOut = output[i];
                  output[i] *= 3.5; 
              }
          };
          let lastOut = 0;
          node.connect(masterGain);
          nodesRef.current.push(node);
      } else {
          // Drone
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.value = 110;
          osc.connect(masterGain);
          osc.start();
          nodesRef.current.push(osc);
      }
  };

  return (
    <div className="h-full bg-gray-50 rounded-3xl p-6 flex flex-col">
        <h2 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-2">
            <Music className="text-indigo-500" /> Therapy Music
        </h2>

        {/* Volume */}
        {playingId && (
            <div className="bg-white p-4 rounded-2xl shadow-sm mb-6 flex items-center gap-4">
                <Volume2 className="text-gray-400" />
                <input 
                    type="range" min="0" max="1" step="0.01" 
                    value={volume} onChange={e => setVolume(parseFloat(e.target.value))}
                    className="flex-1 accent-indigo-500"
                />
            </div>
        )}

        <div className="grid grid-cols-1 gap-4">
            {TRACKS.map(t => (
                <button
                    key={t.id}
                    onClick={() => playTrack(t)}
                    className={`flex items-center p-4 rounded-2xl transition-all border-2 ${playingId === t.id ? 'bg-white border-indigo-200 shadow-lg scale-105' : 'bg-white border-transparent hover:bg-gray-100'}`}
                >
                    <div className={`w-12 h-12 rounded-xl ${t.bgColor} ${t.color} flex items-center justify-center mr-4`}>
                        {t.icon}
                    </div>
                    <div className="flex-1 text-left">
                        <h3 className="font-bold text-gray-800">{t.title}</h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                        {playingId === t.id ? <Pause size={18} /> : <Play size={18} />}
                    </div>
                </button>
            ))}
        </div>
    </div>
  );
};


import React from 'react';
import { TrendingUp, Target, Star, Zap, ChevronLeft } from 'lucide-react';
import { UserProgress } from '../types';

interface Props {
  progress: UserProgress;
  onBack: () => void;
}

const ProgressBar = ({ value, color, label }: { value: number, color: string, label: string }) => (
  <div className="mb-4 last:mb-0">
    <div className="flex justify-between mb-2">
      <span className="font-bold text-gray-700 text-sm">{label}</span>
      <span className={`font-bold text-sm ${color.replace('bg-', 'text-').replace('400', '600')}`}>{value}%</span>
    </div>
    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
      <div className={`h-full rounded-full transition-all duration-1000 ${color}`} style={{ width: `${value}%` }} />
    </div>
  </div>
);

const StatCard = ({ icon, value, label, color, bgColor }: any) => (
  <div className={`flex-1 min-w-[140px] p-5 rounded-2xl ${bgColor} flex flex-col items-center text-center shadow-sm border border-transparent hover:border-black/5 transition-all`}>
    <div className={`w-12 h-12 rounded-xl bg-white/60 flex items-center justify-center mb-3 ${color} shadow-sm`}>
      {icon}
    </div>
    <span className={`text-3xl font-black ${color}`}>{value}</span>
    <span className="text-xs font-bold text-gray-500 uppercase mt-1 tracking-wide">{label}</span>
  </div>
);

export const ProgressScreen: React.FC<Props> = ({ progress, onBack }) => {
  // Mock data if empty for visualization
  const sessions = progress.history || [];
  const recentSessions = [...sessions].reverse().slice(0, 10);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      {/* Header */}
      <div className="bg-white sticky top-0 z-10 px-6 py-4 flex items-center gap-4 shadow-sm">
        <button onClick={onBack} className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
          <ChevronLeft size={24} className="text-gray-700"/>
        </button>
        <h1 className="text-2xl font-black text-gray-800">My Progress</h1>
      </div>

      <div className="p-6 space-y-8 max-w-2xl mx-auto animate-pop">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <StatCard 
            icon={<Target size={24}/>} 
            value={progress.totalSessions} 
            label="Total Sessions" 
            color="text-indigo-600" 
            bgColor="bg-indigo-50"
          />
          <StatCard 
            icon={<TrendingUp size={24}/>} 
            value={`${progress.accuracy}%`} 
            label="Accuracy" 
            color="text-emerald-600" 
            bgColor="bg-emerald-50"
          />
          <StatCard 
            icon={<Star size={24}/>} 
            value={progress.stars} 
            label="Stars Earned" 
            color="text-amber-500" 
            bgColor="bg-amber-50"
          />
          <StatCard 
            icon={<Zap size={24}/>} 
            value={progress.dailyStreak} 
            label="Day Streak" 
            color="text-purple-600" 
            bgColor="bg-purple-50"
          />
        </div>

        {/* Therapy Progress */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <TrendingUp className="text-blue-500" /> Therapy Goals
          </h2>
          <div className="space-y-2">
            <ProgressBar value={progress.therapyProgress?.oralMotor || 0} color="bg-teal-400" label="Oral Motor" />
            <ProgressBar value={progress.therapyProgress?.stuttering || 0} color="bg-sky-400" label="Stuttering" />
            <ProgressBar value={progress.therapyProgress?.chaining || 0} color="bg-violet-400" label="Chaining" />
            <ProgressBar value={progress.therapyProgress?.aphasia || 0} color="bg-rose-400" label="Aphasia" />
          </div>
        </div>

        {/* Recent Sessions */}
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">Recent Activity</h2>
          {recentSessions.length === 0 ? (
             <div className="bg-white p-8 rounded-3xl text-center border border-gray-100 shadow-sm py-12">
                 <div className="text-5xl mb-4">📊</div>
                 <p className="font-bold text-gray-600 text-lg">No sessions yet</p>
                 <p className="text-sm text-gray-400 mt-1">Start practicing to see data!</p>
             </div>
          ) : (
             <div className="space-y-3">
                 {recentSessions.map((s, i) => (
                     <div key={i} className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm border border-gray-100">
                         <div className={`w-3 h-3 rounded-full ${s.correct ? 'bg-green-500' : 'bg-red-400'}`} />
                         <div className="flex-1">
                             <p className="font-bold text-gray-800 text-lg">{s.word}</p>
                             <p className="text-sm text-gray-500">Said: "{s.spoken}"</p>
                         </div>
                         <span className={`font-black text-2xl ${s.correct ? 'text-green-500' : 'text-red-400'}`}>
                             {s.correct ? '✓' : '✗'}
                         </span>
                     </div>
                 ))}
             </div>
          )}
        </div>

        {/* Milestones */}
        <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">Milestones</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
                {[
                    { count: 10, emoji: '🥉', label: '10 Sessions' },
                    { count: 50, emoji: '🥈', label: '50 Sessions' },
                    { count: 100, emoji: '🥇', label: '100 Sessions' },
                    { count: 500, emoji: '👑', label: '500 Sessions' },
                ].map(m => {
                    const achieved = progress.totalSessions >= m.count;
                    return (
                        <div key={m.count} className={`min-w-[110px] bg-white p-4 rounded-2xl flex flex-col items-center border shadow-sm transition-all ${achieved ? 'border-yellow-200 bg-yellow-50' : 'border-gray-100 opacity-50 grayscale'}`}>
                            <span className="text-4xl mb-2">{m.emoji}</span>
                            <span className="text-[10px] font-bold text-gray-400 uppercase text-center">{m.label}</span>
                        </div>
                    );
                })}
            </div>
        </div>
      </div>
    </div>
  );
};


import React, { useState } from 'react';
import { View, Language, UserProgress, GameItem, CaregiverSettings } from './types';
import { LEVELS, UI_TEXT, INITIAL_GAME_ITEMS } from './constants';
import LanguageSelector from './components/LanguageSelector';
import LevelGame from './components/LevelGame';
import ParentDashboard from './components/ParentDashboard';
import { ProgressScreen } from './components/ProgressScreen';
import { AIMotivator } from './components/AIMotivator';
import { SketchBook } from './components/therapy/SketchBook';
import { CommunicationBoard } from './components/therapy/CommunicationBoard';
import { OralMotor } from './components/therapy/OralMotor';
import { TherapyMusic } from './components/therapy/TherapyMusic';
import { SpeechPractice } from './components/therapy/SpeechPractice';
import { SentenceBuilder } from './components/therapy/SentenceBuilder';
import { ChainingTherapy } from './components/therapy/ChainingTherapy';
import { AphasiaTherapy } from './components/therapy/AphasiaTherapy';
import { StutteringTherapy } from './components/therapy/StutteringTherapy';

import { 
    Settings, Star, ChevronLeft, ChevronRight, PlayCircle, CheckCircle, RotateCcw, 
    Gamepad2, Grid, Trophy, Sparkles, Mic, Palette, Music, 
    Layout, Link, Brain, Wind, Smile, MessageSquare, UserCircle 
} from 'lucide-react';
import { audioService } from './services/audioService';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.LANGUAGE_SELECT);
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [activeLevelId, setActiveLevelId] = useState<number | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);
  const [gameItems, setGameItems] = useState<GameItem[]>(INITIAL_GAME_ITEMS);
  const [isGameMenuOpen, setIsGameMenuOpen] = useState(false);
  
  // Persisted state simulation
  const [progress, setProgress] = useState<UserProgress>({
    stars: 0,
    levelsUnlocked: 1, 
    badges: [],
    categoryStrengths: {},
    totalSessions: 12, // Mock data for demo
    dailyStreak: 3,
    accuracy: 85,
    therapyProgress: { oralMotor: 30, stuttering: 15, chaining: 60, aphasia: 10 },
    caregiverSettings: {
        password: '1234',
        goal: 'Practice 15 mins daily',
        customWords: []
    },
    history: [
       { id: '1', date: '2023-10-01', word: 'Apple', spoken: 'Apple', correct: true },
       { id: '2', date: '2023-10-01', word: 'Banana', spoken: 'Bana', correct: false },
       { id: '3', date: '2023-10-02', word: 'Cat', spoken: 'Cat', correct: true },
    ]
  });

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setView(View.HOME);
    audioService.speak(UI_TEXT.appTitle[lang], lang);
  };

  const handleLevelComplete = (starsEarned: number) => {
      setProgress(prev => {
          const newUnlocked = activeLevelId === prev.levelsUnlocked 
              ? Math.min(7, prev.levelsUnlocked + 1)
              : prev.levelsUnlocked;
          return {
              ...prev,
              stars: prev.stars + starsEarned,
              levelsUnlocked: newUnlocked
          }
      });
      setView(View.HOME);
      setActiveLevelId(null);
      setIsGameMenuOpen(true);
  };

  const handleAddItem = (newItem: GameItem) => {
    setGameItems(prev => [...prev, newItem]);
  };
  
  const handleUpdateProgress = (starsToAdd: number) => {
      setProgress(prev => ({ ...prev, stars: prev.stars + starsToAdd }));
  };

  const handleUpdateCaregiverSettings = (newSettings: Partial<CaregiverSettings>) => {
      setProgress(prev => ({
          ...prev,
          caregiverSettings: {
              ...prev.caregiverSettings,
              ...newSettings
          }
      }));
  };

  const getThemeColors = (originalColor: string) => {
      if (originalColor.includes('red')) return { bg: 'bg-red-50', text: 'text-red-600', iconBg: 'bg-red-100' };
      if (originalColor.includes('orange')) return { bg: 'bg-orange-50', text: 'text-orange-600', iconBg: 'bg-orange-100' };
      if (originalColor.includes('blue')) return { bg: 'bg-sky-50', text: 'text-sky-600', iconBg: 'bg-sky-100' };
      if (originalColor.includes('green')) return { bg: 'bg-green-50', text: 'text-green-600', iconBg: 'bg-green-100' };
      if (originalColor.includes('teal')) return { bg: 'bg-teal-50', text: 'text-teal-600', iconBg: 'bg-teal-100' };
      if (originalColor.includes('yellow')) return { bg: 'bg-yellow-50', text: 'text-yellow-600', iconBg: 'bg-yellow-100' };
      if (originalColor.includes('purple')) return { bg: 'bg-purple-50', text: 'text-purple-600', iconBg: 'bg-purple-100' };
      return { bg: 'bg-gray-50', text: 'text-gray-600', iconBg: 'bg-gray-100' };
  };

  // Helper to render simple placeholder view
  const PlaceholderView = ({ title, icon, color }: any) => (
      <div className={`h-full flex flex-col items-center justify-center p-8 text-center ${color.bg} rounded-3xl`}>
          <div className={`w-24 h-24 rounded-full ${color.iconBg} ${color.text} flex items-center justify-center mb-6`}>
              {icon}
          </div>
          <h2 className={`text-3xl font-black ${color.text} mb-2`}>{title}</h2>
          <p className="text-gray-500 font-bold">This therapy module is coming soon!</p>
          <button onClick={() => setView(View.HOME)} className="mt-8 bg-white px-6 py-2 rounded-full shadow-sm font-bold text-gray-500">Back</button>
      </div>
  );

  // Views Mapping
  if (view === View.LANGUAGE_SELECT) {
    return <LanguageSelector onSelect={handleLanguageSelect} />;
  }

  if (view === View.GAME && activeLevelId !== null) {
    return (
      <LevelGame 
        levelId={activeLevelId} 
        language={language}
        onExit={() => setView(View.HOME)}
        onComplete={handleLevelComplete}
        items={gameItems}
        onAddItem={handleAddItem}
      />
    );
  }

  // --- RENDER CONTENT BASED ON VIEW ---
  const renderMainContent = () => {
    switch(view) {
        case View.MOTIVATOR:
            return <AIMotivator progress={progress} onUpdateProgress={handleUpdateProgress} onBack={() => setView(View.HOME)} />;
        case View.PROGRESS:
            return <ProgressScreen progress={progress} onBack={() => setView(View.HOME)} />;
        case View.SKETCH:
            return <SketchBook />;
        case View.COMM_BOARD:
            return <CommunicationBoard language={language} />;
        case View.ORAL_MOTOR:
            return <OralMotor />;
        case View.MUSIC:
            return <TherapyMusic />;
        case View.SPEECH_PRACTICE:
            return <SpeechPractice />;
        case View.SENTENCE_BUILDER:
            return <SentenceBuilder />;
        case View.CHAINING:
            return <ChainingTherapy />;
        case View.APHASIA:
            return <AphasiaTherapy />;
        case View.STUTTERING:
            return <StutteringTherapy />;
        default:
            // This case handles View.HOME when isGameMenuOpen is true or false
            if (isGameMenuOpen) {
                return (
                    <div className="w-full space-y-6 animate-pop pb-10">
                        <div className="flex items-center justify-between">
                            <button 
                                onClick={() => setIsGameMenuOpen(false)}
                                className="flex items-center gap-2 bg-white border border-gray-100 px-4 py-2 rounded-full shadow-sm text-gray-600 font-bold hover:bg-gray-50 transition-colors"
                            >
                                <ChevronLeft size={20} />
                                {UI_TEXT.back[language]}
                            </button>
                            <span className="font-bold text-gray-400 text-sm uppercase tracking-wider">Select a Game</span>
                        </div>
                        
                        {/* New Speech Practice Feature Banner */}
                        <button
                            onClick={() => setView(View.SPEECH_PRACTICE)}
                            className="w-full bg-gradient-to-r from-pink-400 to-rose-500 rounded-[2rem] p-5 flex items-center justify-between shadow-lg shadow-pink-200 transform transition-all active:scale-95 text-white relative overflow-hidden group"
                        >
                            <div className="flex flex-col items-start z-10">
                                <h3 className="text-xl font-black flex items-center gap-2">
                                    <Mic size={24} className="animate-pulse fill-white/20"/> Speech Practice
                                </h3>
                                <p className="text-sm font-bold opacity-90 text-pink-50">Speak words & get feedback!</p>
                            </div>
                            <div className="text-6xl opacity-20 absolute -right-2 -bottom-4 rotate-12 transition-transform group-hover:scale-110 group-hover:rotate-6">
                                🗣️
                            </div>
                            <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm z-10">
                                <ChevronRight size={24} />
                            </div>
                        </button>

                        <div className="grid grid-cols-2 gap-4">
                        {LEVELS.map((level) => {
                            const isCompleted = level.id < progress.levelsUnlocked;
                            const isRecommended = level.id === progress.levelsUnlocked;
                            const theme = getThemeColors(level.color);
                            return (
                                <button
                                    key={level.id}
                                    onClick={() => { setActiveLevelId(level.id); setView(View.GAME); }}
                                    className={`aspect-[4/5] rounded-[2.5rem] p-5 flex flex-col justify-between text-left relative overflow-hidden transition-all duration-200 active:scale-95 shadow-sm ${theme.bg} ${isRecommended ? 'ring-2 ring-offset-2 ring-green-400' : ''}`}
                                >
                                    {isRecommended && <div className="absolute top-0 right-0 bg-green-400 text-white text-[10px] font-black px-3 py-1 rounded-bl-xl">START HERE</div>}
                                    {isCompleted && <div className="absolute top-4 right-4 text-yellow-500"><Star size={20} fill="currentColor" /></div>}
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-sm ${theme.iconBg} ${theme.text}`}>
                                        {isCompleted ? <CheckCircle size={20} /> : (isRecommended ? <PlayCircle size={20} /> : level.id)}
                                    </div>
                                    <div className="space-y-1 z-10">
                                        <h3 className={`text-lg font-bold leading-tight ${theme.text}`}>{level.title[language]}</h3>
                                        <p className={`text-xs font-bold opacity-70 ${theme.text}`}>{isCompleted ? 'Mastered!' : 'Tap to Play'}</p>
                                    </div>
                                </button>
                            );
                        })}
                        </div>
                    </div>
                );
            }
            
            // DASHBOARD GRID
            const DASHBOARD_ITEMS = [
                { id: 'active', title: 'Active Games', subtitle: 'Play & Learn', icon: <Gamepad2 size={24}/>, color: 'sky', action: () => setIsGameMenuOpen(true) },
                { id: 'speech', title: 'Speech Practice', subtitle: 'Practice words', icon: <Mic size={24}/>, color: 'pink', action: () => setView(View.SPEECH_PRACTICE) },
                { id: 'comm', title: 'Communication...', subtitle: 'Express needs', icon: <MessageSquare size={24}/>, color: 'teal', action: () => setView(View.COMM_BOARD) },
                { id: 'sentence', title: 'Sentence Builder', subtitle: 'Build sentences', icon: <Layout size={24}/>, color: 'orange', action: () => setView(View.SENTENCE_BUILDER) },
                { id: 'music', title: 'Therapy Music', subtitle: 'Calming sounds', icon: <Music size={24}/>, color: 'purple', action: () => setView(View.MUSIC) },
                { id: 'sketch', title: 'Sketch Book', subtitle: 'Draw and express', icon: <Palette size={24}/>, color: 'blue', action: () => setView(View.SKETCH) },
                { id: 'oral', title: 'Oral Motor', subtitle: 'Strengthen muscles', icon: <Smile size={24}/>, color: 'green', action: () => setView(View.ORAL_MOTOR) },
                { id: 'stutter', title: 'Stuttering Therapy', subtitle: 'Improve fluency', icon: <Wind size={24}/>, color: 'cyan', action: () => setView(View.STUTTERING) },
                { id: 'chaining', title: 'Chaining Therapy', subtitle: 'Break words apart', icon: <Link size={24}/>, color: 'violet', action: () => setView(View.CHAINING) },
                { id: 'aphasia', title: 'Aphasia Therapy', subtitle: 'Speech recovery', icon: <Brain size={24}/>, color: 'rose', action: () => setView(View.APHASIA) },
                { id: 'progress', title: 'My Progress', subtitle: 'Track your journey', icon: <Trophy size={24}/>, color: 'emerald', action: () => setView(View.PROGRESS) },
                { id: 'caregiver', title: 'Caregiver Dashboard', subtitle: 'Manage settings', icon: <UserCircle size={24}/>, color: 'slate', action: () => setShowDashboard(true) },
                { id: 'motivator', title: 'AI Motivator', subtitle: 'Daily encouragement', icon: <Sparkles size={24}/>, color: 'amber', action: () => setView(View.MOTIVATOR) }, // Placeholder logic for now
            ];

            return (
                <div className="animate-pop grid grid-cols-2 gap-4">
                    {DASHBOARD_ITEMS.map((item) => (
                        <button
                            key={item.id}
                            onClick={item.action}
                            className={`col-span-1 aspect-[4/5] bg-${item.color}-50 rounded-[2.5rem] p-5 flex flex-col justify-between text-left hover:scale-[1.02] active:scale-95 transition-all shadow-sm group`}
                        >
                            <div className={`w-12 h-12 rounded-full bg-white text-${item.color}-500 flex items-center justify-center shadow-sm text-2xl group-hover:scale-110 transition-transform`}>
                                {item.icon}
                            </div>
                            <div className="space-y-1">
                                <h3 className={`text-lg font-bold text-${item.color}-700 leading-tight`}>{item.title}</h3>
                                <p className={`text-xs text-${item.color}-600/70 font-bold`}>{item.subtitle}</p>
                            </div>
                        </button>
                    ))}
                </div>
            );
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF6] pb-20 font-sans">
      {showDashboard && (
          <ParentDashboard 
            progress={progress} 
            language={language} 
            onClose={() => setShowDashboard(false)}
            onUpdateSettings={handleUpdateCaregiverSettings} 
          />
      )}

      {/* Header */}
      <header className="sticky top-0 bg-[#FFFBF6]/90 backdrop-blur-md z-40 px-6 py-4 flex justify-between items-center border-b border-orange-50">
        <div className="flex flex-col">
           <span className="text-sm text-gray-500 font-bold">Hello there!</span>
           <h1 className="text-2xl font-black text-gray-800 fun-font">{UI_TEXT.appTitle[language]}</h1>
           <div className="flex items-center gap-2 text-xs font-bold text-gray-400 mt-1">
               <span>🔥 {progress.dailyStreak} day streak</span>
               <span>•</span>
               <span>🎯 {progress.totalSessions} sessions</span>
           </div>
        </div>

        <div className="flex items-center gap-2 bg-white border-2 border-orange-100 rounded-full px-3 py-1 shadow-sm">
            <Star className="text-yellow-400 fill-current" size={18} />
            <span className="font-black text-gray-700">{progress.stars}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-6 py-4 space-y-6">
          {/* Internal View Header (Back Button) */}
          {view !== View.HOME && view !== View.GAME && view !== View.PROGRESS && view !== View.MOTIVATOR && (
               <div className="flex items-center gap-4 mb-4">
                   <button onClick={() => setView(View.HOME)} className="p-2 bg-white rounded-full shadow text-gray-600"><ChevronLeft/></button>
                   <h2 className="text-xl font-bold text-gray-700">
                       {view.replace('_', ' ')}
                   </h2>
               </div>
          )}

          {renderMainContent()}
      </main>
    </div>
  );
};

export default App;


import React, { useState, useEffect, useCallback } from 'react';
import { GameItem, Language } from '../types';
import { LEVEL_INSTRUCTIONS, UI_TEXT, LEVELS, MOTIVATIONAL_PHRASES } from '../constants';
import { audioService } from '../services/audioService';
import { speechService } from '../services/speechService';
import { ArrowLeft, Star, Volume2, RefreshCw, Check, X, Plus, RotateCcw, HelpCircle, Layers, Mic } from 'lucide-react';
import Confetti from './Confetti';

interface LevelGameProps {
  levelId: number;
  language: Language;
  onExit: () => void;
  onComplete: (stars: number) => void;
  items: GameItem[];
  onAddItem: (item: GameItem) => void;
}

const TOTAL_STAGES = 3;

const LevelGame: React.FC<LevelGameProps> = ({ levelId, language, onExit, onComplete, items, onAddItem }) => {
  const [stage, setStage] = useState(1);
  const [currentItems, setCurrentItems] = useState<GameItem[]>([]);
  const [targetItem, setTargetItem] = useState<GameItem | null>(null);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [message, setMessage] = useState('');
  const [timeLeft, setTimeLeft] = useState(30);
  const [spellingInput, setSpellingInput] = useState<string[]>([]);
  const [completedPairs, setCompletedPairs] = useState<string[]>([]);
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [tappedItems, setTappedItems] = useState<Set<string>>(new Set());
  const [showHelp, setShowHelp] = useState(false);
  const [shadowTransforms, setShadowTransforms] = useState<Record<string, string>>({});
  
  // Speech Practice State
  const [activePracticeItem, setActivePracticeItem] = useState<GameItem | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speechFeedback, setSpeechFeedback] = useState<string | null>(null);

  // Add Word Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newWordData, setNewWordData] = useState({ emoji: '', en: '', ta: '', hi: '' });

  // Initialize Level Logic based on current STAGE
  const initLevel = useCallback(() => {
    setShowConfetti(false);
    setMessage('');
    setCompletedPairs([]);
    setSelectedMatchId(null);
    setSpellingInput([]);
    setTappedItems(new Set());
    setScore(0);
    setShadowTransforms({});
    setActivePracticeItem(null);
    setSpeechFeedback(null);

    // Helper to get unique items for the stage from the master list (stable order)
    // We start from index 0 and move up based on stage to ensure freshness.
    const getStageItems = (count: number, offsetMultiplier: number = 0) => {
        const start = (stage - 1) * count + (offsetMultiplier);
        // If we run out of items, wrap around or shuffle all
        if (start + count > items.length) {
            return [...items].sort(() => 0.5 - Math.random()).slice(0, count);
        }
        // Slice stable range then shuffle for display
        return items.slice(start, start + count).sort(() => 0.5 - Math.random());
    };

    const allItemsShuffled = [...items].sort(() => 0.5 - Math.random());
    
    // BASIC & MORE WORDS (Level 1 & 2)
    if (levelId === 1) {
        // Stage 1: 0-6, Stage 2: 6-12, Stage 3: 12-18
        // Using explicit stable slicing from previous step logic but dynamic
        let start = 0; let end = 6;
        if (stage === 2) { start = 6; end = 12; }
        if (stage === 3) { start = 12; end = 18; }
        if (end > items.length) end = items.length;
        setCurrentItems(items.slice(start, end));
    }
    else if (levelId === 2) {
        // Level 2 starts later in the list
        let start = 16; let end = 22;
        if (stage === 2) { start = 22; end = 28; }
        if (stage === 3) { start = 28; end = items.length; }
        
        if (start >= items.length) {
             setCurrentItems(allItemsShuffled.slice(0, 6));
        } else {
             setCurrentItems(items.slice(start, end));
        }
    }
    // FIND OBJECT (Level 3)
    else if (levelId === 3) {
        // Use random shuffle for Find It as order doesn't matter for "freshness" as much as variety
        const poolSize = 3 * stage;
        const selection = allItemsShuffled.slice(0, poolSize);
        setCurrentItems(selection);
        setTargetItem(selection[Math.floor(Math.random() * selection.length)]);
    } 
    // MATCHING (Level 4 - Easy)
    else if (levelId === 4) {
        const pairCount = stage === 1 ? 2 : 3;
        // Use stable slice to avoid repeats across stages
        // Offset by 0 to use early items for easy levels
        const selection = getStageItems(pairCount, 0); 
        setCurrentItems(selection);
    } 
    // MATCHING (Level 5 - Hard)
    else if (levelId === 5) {
        const pairCount = 3 + stage;
        // Offset by 10 to use different items than Level 4 if possible
        const selection = getStageItems(pairCount, 10);
        setCurrentItems(selection);
        
        // Generate innovative transforms for shadows
        const transforms: Record<string, string> = {};
        selection.forEach(item => {
            const opts = [
                'rotate(90deg)', 
                'rotate(180deg)', 
                'rotate(-90deg)', 
                'scaleX(-1)'
            ];
            transforms[item.id] = opts[Math.floor(Math.random() * opts.length)];
        });
        setShadowTransforms(transforms);
    } 
    // SPEED ROUND (Level 6)
    else if (levelId === 6) {
        const time = 35 - (stage * 5);
        const selection = allItemsShuffled.slice(0, 4);
        setCurrentItems(selection);
        setTargetItem(selection[Math.floor(Math.random() * selection.length)]);
        setTimeLeft(time);
    } 
    // SPELLING (Level 7)
    else if (levelId === 7) {
       let filteredItems = [];
       if (stage === 1) filteredItems = items.filter(i => i.names.en.length <= 3);
       else if (stage === 2) filteredItems = items.filter(i => i.names.en.length === 4);
       else filteredItems = items.filter(i => i.names.en.length >= 5);

       if (filteredItems.length === 0) filteredItems = allItemsShuffled;
       const item = filteredItems[Math.floor(Math.random() * filteredItems.length)];
       setTargetItem(item);
       setCurrentItems([item]); 
    }
  }, [levelId, items, stage]);

  useEffect(() => {
    initLevel();
  }, [initLevel]);

  // TTS on load
  useEffect(() => {
    const instruction = LEVEL_INSTRUCTIONS[levelId as keyof typeof LEVEL_INSTRUCTIONS]?.[language];
    if (instruction) {
      setTimeout(() => audioService.speak(instruction, language), 500);
    }
    
    // Auto speak target
    if ((levelId === 3 || levelId === 6) && targetItem) {
        setTimeout(() => {
            const name = targetItem.names[language];
            const prefix = levelId === 3 ? LEVEL_INSTRUCTIONS[3][language] : "";
            audioService.speak(`${prefix} ${name}`, language);
        }, 1200);
    }
  }, [levelId, language, targetItem, stage]);

  // Timer
  useEffect(() => {
    if (levelId !== 6) return;
    if (timeLeft <= 0) {
       audioService.playErrorSound();
       setMessage(UI_TEXT.tryAgain[language]);
       return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, levelId, language]);


  const handleItemClick = (item: GameItem) => {
    // Learning Levels
    if (levelId === 1 || levelId === 2) {
      audioService.speak(item.names[language], language);
      const el = document.getElementById(`item-${item.id}`);
      el?.classList.add('animate-pop');
      setTimeout(() => el?.classList.remove('animate-pop'), 300);
      
      const newTapped = new Set(tappedItems);
      newTapped.add(item.id);
      setTappedItems(newTapped);
      
      // Set Active Practice Item for Speech
      setActivePracticeItem(item);
      setSpeechFeedback(null);
      
      if (newTapped.size >= currentItems.length && !message) {
          // Don't auto-advance too fast if they want to practice
          // setTimeout(() => handleSuccess(), 4000);
      }
      return;
    }

    // Find Object
    if (levelId === 3) {
        if (targetItem && item.id === targetItem.id) {
            handleSuccess();
        } else {
            audioService.playErrorSound();
        }
    }

    // Speed Round
    if (levelId === 6) {
        if (targetItem && item.id === targetItem.id) {
            setScore(s => s + 10);
            audioService.playSuccessSound();
            handleSuccess();
        } else {
            audioService.playErrorSound();
            setScore(s => Math.max(0, s - 5));
        }
    }
  };

  const handleMatchClick = (itemId: string, isShadow: boolean) => {
      if (completedPairs.includes(itemId)) return;

      if (!selectedMatchId) {
          if (isShadow) {
             setSelectedMatchId(itemId);
             return;
          }
          setSelectedMatchId(itemId);
          audioService.speak(items.find(i => i.id === itemId)?.names[language] || '', language);
          return;
      }

      // Check Match
      if (selectedMatchId === itemId) {
          audioService.playSuccessSound();
          const newPairs = [...completedPairs, itemId];
          setCompletedPairs(newPairs);
          setSelectedMatchId(null);
          
          if (newPairs.length === currentItems.length) {
              handleSuccess();
          }
      } else {
          audioService.playErrorSound();
          setSelectedMatchId(null);
      }
  };

  const handleSpellingDrop = (letter: string, index: number) => {
     if (!targetItem) return;
     const correctWord = targetItem.spelling[language];
     const currentInput = [...spellingInput];
     currentInput[index] = letter;
     setSpellingInput(currentInput);

     if (currentInput.filter(Boolean).length === correctWord.length) {
         if (currentInput.join('') === correctWord.join('')) {
             handleSuccess();
         }
     }
  };

  const handleSuccess = () => {
      audioService.playSuccessSound();
      setShowConfetti(true);
      
      // Random Motivational Phrase
      const phrases = MOTIVATIONAL_PHRASES[language];
      const randomCheer = phrases[Math.floor(Math.random() * phrases.length)];
      
      setMessage(randomCheer);
      audioService.speak(randomCheer, language);
  };

  const handleNext = () => {
      if (stage < TOTAL_STAGES) {
          setStage(s => s + 1);
          initLevel(); 
      } else {
          onComplete(3);
      }
  };

  const handleAddWordSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!newWordData.emoji || !newWordData.en) return;
      const newItem: GameItem = {
          id: newWordData.en.toLowerCase().replace(/\s/g, '_'),
          image: newWordData.emoji,
          names: {
              en: newWordData.en,
              ta: newWordData.ta || newWordData.en,
              hi: newWordData.hi || newWordData.en,
          },
          spelling: {
              en: newWordData.en.toUpperCase().split(''),
              ta: (newWordData.ta || newWordData.en).split(''),
              hi: (newWordData.hi || newWordData.en).split('')
          }
      };
      onAddItem(newItem);
      setIsAddModalOpen(false);
      setNewWordData({ emoji: '', en: '', ta: '', hi: '' });
      initLevel();
  };

  const handlePracticeListen = async (item: GameItem) => {
      if (!speechService.isSupported()) {
          setSpeechFeedback("Mic not supported");
          return;
      }
      setIsListening(true);
      setSpeechFeedback("Listening...");
      try {
          const spoken = await speechService.listen(language);
          const score = speechService.calculateScore(spoken, item.names[language]);
          
          if (score > 60) {
              setSpeechFeedback("Great job! 🎉");
              audioService.playSuccessSound();
              setShowConfetti(true);
              setTimeout(() => setShowConfetti(false), 2000);
          } else {
              setSpeechFeedback("Try again!");
          }
      } catch (e: any) {
          if (e === 'not-allowed' || e === 'permission-denied') {
             setSpeechFeedback("Mic Access Denied");
          } else if (e === 'no-speech') {
             setSpeechFeedback("No speech heard");
          } else {
             setSpeechFeedback("Tap to try again");
          }
      } finally {
          setIsListening(false);
      }
  };

  // --- RENDERERS ---

  const renderLearningLevel = () => (
    <>
        <div className={`grid gap-6 p-4 pb-32 w-full ${currentItems.length > 4 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {currentItems.map(item => (
            <button
            key={item.id}
            id={`item-${item.id}`}
            onClick={() => handleItemClick(item)}
            className={`
                bg-white rounded-3xl p-4 shadow-lg border-b-8 border-gray-200 active:border-b-0 active:translate-y-2 transition-all flex flex-col items-center justify-center aspect-square relative
                ${tappedItems.has(item.id) ? 'border-green-300 bg-green-50' : ''}
                ${activePracticeItem?.id === item.id ? 'ring-4 ring-blue-300' : ''}
            `}
            >
            <span className="text-5xl md:text-7xl mb-2 select-none">{item.image}</span>
            <span className="text-lg md:text-xl font-bold text-gray-700">{item.names[language]}</span>
            {tappedItems.has(item.id) && <Check className="text-green-500 mt-1" size={20}/>}
            
            {/* Embedded Mic Button for Active Item */}
            {activePracticeItem?.id === item.id && (
                <div 
                    onClick={(e) => { e.stopPropagation(); handlePracticeListen(item); }}
                    className={`absolute -bottom-4 bg-blue-500 text-white p-3 rounded-full shadow-lg hover:scale-110 active:scale-90 transition-transform ${isListening ? 'animate-pulse bg-red-500' : ''}`}
                >
                    <Mic size={20} />
                </div>
            )}
            </button>
        ))}
        </div>
        
        {/* Practice Feedback Toast */}
        {activePracticeItem && speechFeedback && (
             <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-white px-6 py-2 rounded-full shadow-xl font-bold text-blue-600 animate-pop z-40 border-2 border-blue-100 whitespace-nowrap">
                 {speechFeedback}
             </div>
        )}
        
        {/* Next Button for Learning Levels (since we don't auto-advance immediately now to allow practice) */}
        {tappedItems.size >= currentItems.length && !message && (
             <button 
                onClick={() => handleSuccess()}
                className="fixed bottom-6 w-64 bg-green-500 text-white py-4 rounded-full shadow-2xl font-black text-xl hover:scale-105 active:scale-95 transition-all z-30 animate-pop"
             >
                 Finish Stage ➜
             </button>
        )}

        {/* Add Word Button (only visible if not complete) */}
        {tappedItems.size < currentItems.length && (
            <button 
                onClick={() => setIsAddModalOpen(true)}
                className="fixed bottom-6 right-6 w-16 h-16 bg-blue-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-600 transition-colors z-30"
            >
                <Plus size={32} />
            </button>
        )}

        {isAddModalOpen && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                <form onSubmit={handleAddWordSubmit} className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl space-y-4">
                    <h3 className="text-2xl font-bold text-gray-800 text-center">{UI_TEXT.addWord[language]}</h3>
                    <div className="space-y-3">
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase">Emoji</label>
                            <input 
                                type="text" 
                                placeholder="🍎" 
                                className="w-full text-center text-4xl p-2 border-2 border-gray-200 rounded-xl focus:border-green-500 outline-none"
                                value={newWordData.emoji}
                                onChange={e => setNewWordData({...newWordData, emoji: e.target.value})}
                                maxLength={2}
                                required
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase">English</label>
                            <input 
                                type="text" 
                                placeholder="Apple" 
                                className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-green-500 outline-none font-bold"
                                value={newWordData.en}
                                onChange={e => setNewWordData({...newWordData, en: e.target.value})}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase">Tamil</label>
                                <input type="text" className="w-full p-3 border-2 border-gray-200 rounded-xl outline-none font-bold" value={newWordData.ta} onChange={e => setNewWordData({...newWordData, ta: e.target.value})} />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase">Hindi</label>
                                <input type="text" className="w-full p-3 border-2 border-gray-200 rounded-xl outline-none font-bold" value={newWordData.hi} onChange={e => setNewWordData({...newWordData, hi: e.target.value})} />
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-3 mt-4">
                        <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-bold">{UI_TEXT.cancel[language]}</button>
                        <button type="submit" className="flex-1 bg-green-500 text-white py-3 rounded-xl font-bold">{UI_TEXT.save[language]}</button>
                    </div>
                </form>
            </div>
        )}
    </>
  );

  const renderFindObject = () => (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-8 text-indigo-700 bg-white/80 p-4 rounded-xl shadow-sm">
            {LEVEL_INSTRUCTIONS[3][language]} <span className="text-pink-600 underline">{targetItem?.names[language]}</span>
        </h2>
        <div className={`flex flex-wrap justify-center gap-4 ${currentItems.length > 6 ? 'scale-90' : ''}`}>
            {currentItems.map(item => (
                <button
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    className="bg-white rounded-full w-24 h-24 md:w-32 md:h-32 shadow-xl flex items-center justify-center text-5xl md:text-6xl hover:scale-110 active:scale-90 transition-transform border-4 border-transparent hover:border-indigo-200"
                >
                    {item.image}
                </button>
            ))}
        </div>
    </div>
  );

  const renderMatching = () => (
      <div className="grid grid-cols-2 gap-8 w-full max-w-2xl mx-auto p-4 pb-20">
          <div className="space-y-4">
              {currentItems.map(item => (
                  <button
                    key={`src-${item.id}`}
                    disabled={completedPairs.includes(item.id)}
                    onClick={() => handleMatchClick(item.id, false)}
                    className={`w-full p-4 rounded-2xl flex items-center justify-center text-5xl bg-white shadow-md border-4 transition-all
                        ${completedPairs.includes(item.id) ? 'opacity-0 scale-0' : 'opacity-100'}
                        ${selectedMatchId === item.id ? 'border-yellow-400 scale-105 bg-yellow-50 ring-4 ring-yellow-200' : 'border-transparent'}
                    `}
                  >
                      {item.image}
                  </button>
              ))}
          </div>
          <div className="space-y-4">
              {[...currentItems].reverse().map(item => (
                   <button
                   key={`tgt-${item.id}`}
                   disabled={completedPairs.includes(item.id)}
                   onClick={() => handleMatchClick(item.id, true)}
                   className={`w-full p-4 rounded-2xl flex items-center justify-center text-5xl bg-gray-200 shadow-inner border-4 transition-all overflow-hidden
                       ${completedPairs.includes(item.id) ? 'opacity-0 scale-0' : 'opacity-100'}
                       ${selectedMatchId === item.id ? 'border-yellow-400 ring-4 ring-yellow-200' : 'border-gray-300'}
                   `}
                 >
                     <span 
                        style={{ 
                            filter: 'brightness(0)', 
                            opacity: 0.8,
                            transform: shadowTransforms[item.id] || 'none',
                            display: 'block'
                        }}
                        className="transition-transform duration-500"
                     >
                        {item.image}
                     </span>
                 </button>
              ))}
          </div>
      </div>
  );

  const renderSpeedRound = () => (
    <div className="flex flex-col items-center w-full">
         <div className="w-full max-w-md bg-gray-200 rounded-full h-6 mb-6 overflow-hidden border-2 border-white shadow-sm">
             <div 
                className={`h-full transition-all duration-1000 ${timeLeft < 10 ? 'bg-red-500' : 'bg-green-500'}`} 
                style={{ width: `${(timeLeft / 35) * 100}%` }}
             ></div>
         </div>
         <div className="text-center mb-8">
             <span className="text-xl text-gray-600 uppercase tracking-widest">{UI_TEXT.play[language]}</span>
             <h2 className="text-4xl font-black text-gray-800 animate-pulse mt-2">{targetItem?.names[language]}</h2>
         </div>
         <div className="grid grid-cols-2 gap-4">
            {currentItems.map(item => (
                <button
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    className="bg-white p-8 rounded-3xl shadow-lg text-6xl active:scale-95 transition-transform"
                >
                    {item.image}
                </button>
            ))}
         </div>
    </div>
  );

  const renderSpelling = () => {
      if (!targetItem) return null;
      const letters = targetItem.spelling[language];
      const shuffledLetters = [...letters].sort(() => 0.5 - Math.random());
      
      return (
          <div className="flex flex-col items-center justify-center w-full">
              <div className="text-9xl mb-8 animate-float">{targetItem.image}</div>
              
              {/* Drop Zones */}
              <div className="flex gap-2 mb-12 flex-wrap justify-center">
                  {letters.map((_, idx) => (
                      <div key={idx} className="w-12 h-12 md:w-16 md:h-16 border-b-4 border-gray-400 flex items-center justify-center text-2xl font-bold bg-white/50 rounded-t-lg">
                          {spellingInput[idx] || ''}
                      </div>
                  ))}
              </div>

              {/* Letter Bank */}
              <div className="flex flex-wrap justify-center gap-3">
                  {shuffledLetters.map((char, idx) => (
                      <button
                        key={`${char}-${idx}`}
                        onClick={() => {
                            const emptyIdx = spellingInput.findIndex(v => !v);
                            if (emptyIdx !== -1) {
                                handleSpellingDrop(char, emptyIdx);
                                audioService.speak(char, language);
                            }
                        }}
                        className="w-14 h-14 md:w-16 md:h-16 bg-yellow-400 text-yellow-900 rounded-xl shadow-lg border-b-4 border-yellow-600 active:border-b-0 active:translate-y-1 font-bold text-xl md:text-2xl"
                      >
                          {char}
                      </button>
                  ))}
                  <button 
                    onClick={() => setSpellingInput([])}
                    className="w-14 h-14 bg-red-100 text-red-500 rounded-full flex items-center justify-center hover:bg-red-200"
                  >
                      <RefreshCw size={24} />
                  </button>
              </div>
          </div>
      )
  };


  return (
    <div className={`relative w-full h-screen flex flex-col ${LEVELS[levelId-1]?.color.replace('bg-', 'bg-opacity-20 ') || 'bg-gray-100'}`}>
      {showConfetti && <Confetti />}
      
      {/* Header */}
      <div className="flex justify-between items-center p-4">
        <div className="flex gap-2">
            <button onClick={onExit} className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
                <ArrowLeft size={28} className="text-gray-600" />
            </button>
            <button onClick={() => { setStage(1); initLevel(); }} className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
                <RotateCcw size={28} className="text-blue-500" />
            </button>
        </div>

        {/* Stage Indicator with visual progress */}
        <div className="bg-white/80 backdrop-blur px-4 py-2 rounded-full shadow-sm flex items-center gap-3 border border-white/50">
            <div className="flex gap-1">
                {[1, 2, 3].map(s => (
                    <div 
                        key={s} 
                        className={`w-3 h-3 rounded-full ${s <= stage ? 'bg-purple-500' : 'bg-gray-300'} transition-colors duration-500`}
                    />
                ))}
            </div>
            <span className="font-bold text-gray-700 text-sm">{UI_TEXT.stage[language]} {stage}</span>
        </div>

        <div className="flex gap-2">
            <button onClick={() => setShowHelp(true)} className="p-2 bg-white rounded-full shadow text-green-600">
                <HelpCircle size={24} />
            </button>
            <button onClick={() => audioService.speak(LEVEL_INSTRUCTIONS[levelId as keyof typeof LEVEL_INSTRUCTIONS][language], language)} className="p-2 bg-white rounded-full shadow text-blue-500">
                <Volume2 size={24} />
            </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={`flex-1 overflow-y-auto p-4 flex ${(levelId === 1 || levelId === 2) ? 'items-start justify-center' : 'items-center justify-center'}`}>
          {(levelId === 1 || levelId === 2) && renderLearningLevel()}
          {levelId === 3 && renderFindObject()}
          {(levelId === 4 || levelId === 5) && renderMatching()}
          {levelId === 6 && renderSpeedRound()}
          {levelId === 7 && renderSpelling()}
      </div>

      {/* Help Modal */}
      {showHelp && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
              <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-pop">
                  <div className="flex justify-between items-center mb-4">
                      <h3 className="text-2xl font-bold text-gray-800">{UI_TEXT.howToPlay[language]}</h3>
                      <button onClick={() => setShowHelp(false)} className="bg-gray-100 p-2 rounded-full"><X size={20}/></button>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-xl mb-6 text-center">
                      <p className="text-lg font-bold text-blue-800">
                          {LEVEL_INSTRUCTIONS[levelId as keyof typeof LEVEL_INSTRUCTIONS][language]}
                      </p>
                  </div>
                  <button onClick={() => setShowHelp(false)} className="w-full bg-blue-500 text-white font-bold py-3 rounded-xl shadow-md">
                      OK
                  </button>
              </div>
          </div>
      )}

      {/* Success Modal Overlay */}
      {message && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm">
              <div className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center animate-pop w-[90%] max-w-sm">
                  <div className="text-6xl mb-4">{message === UI_TEXT.tryAgain[language] ? '😅' : '🎉'}</div>
                  <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2 text-center">
                      {message}
                  </h2>
                  
                  {message !== UI_TEXT.tryAgain[language] && (
                     <p className="text-gray-500 font-bold text-xl mb-6">
                        +3 <Star className="inline text-yellow-400 fill-current" />
                     </p>
                  )}
                  
                  {/* Next/Finish Button */}
                  <button 
                    onClick={message === UI_TEXT.tryAgain[language] ? () => initLevel() : handleNext}
                    className="bg-gradient-to-r from-green-400 to-blue-500 text-white font-black text-xl py-4 px-8 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all w-full"
                  >
                      {message === UI_TEXT.tryAgain[language] 
                          ? UI_TEXT.tryAgain[language] 
                          : (stage < TOTAL_STAGES ? UI_TEXT.continue[language] : UI_TEXT.finish[language])
                      } ➜
                  </button>
              </div>
          </div>
      )}
    </div>
  );
};

export default LevelGame;

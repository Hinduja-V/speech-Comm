
import React, { useState } from 'react';
import { UserProgress, Language, CaregiverSettings } from '../types';
import { UI_TEXT } from '../constants';
import { generateParentInsight } from '../services/geminiService';
import { 
    X, Award, BarChart2, Zap, Lock, Unlock, Plus, Trash2, 
    Target, Settings, Eye, RefreshCw 
} from 'lucide-react';

interface Props {
  progress: UserProgress;
  language: Language;
  onClose: () => void;
  onUpdateSettings: (settings: Partial<CaregiverSettings>) => void;
}

const ParentDashboard: React.FC<Props> = ({ progress, language, onClose, onUpdateSettings }) => {
  const [isLocked, setIsLocked] = useState(true);
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Settings Local State
  const [newWord, setNewWord] = useState('');
  const [newGoal, setNewGoal] = useState(progress.caregiverSettings?.goal || '');
  const [newPassword, setNewPassword] = useState('');

  const settings = progress.caregiverSettings || { customWords: [], password: '1234', goal: '' };

  const handleUnlock = (e: React.FormEvent) => {
      e.preventDefault();
      if (passwordInput === (settings.password || '1234')) {
          setIsLocked(false);
          setPasswordInput('');
          setErrorMsg('');
      } else {
          setErrorMsg('Incorrect Password. Default is 1234.');
      }
  };

  const handleGenerateInsight = async () => {
    setLoading(true);
    const result = await generateParentInsight(progress, language);
    setInsight(result);
    setLoading(false);
  };

  const handleAddWord = () => {
      if (!newWord.trim()) return;
      const updatedWords = [...(settings.customWords || []), newWord.trim()];
      onUpdateSettings({ customWords: updatedWords });
      setNewWord('');
  };

  const handleRemoveWord = (index: number) => {
      const updatedWords = (settings.customWords || []).filter((_, i) => i !== index);
      onUpdateSettings({ customWords: updatedWords });
  };

  const handleSaveGoal = () => {
      if (!newGoal.trim()) return;
      onUpdateSettings({ goal: newGoal.trim() });
      alert('Goal saved successfully!');
  };

  const handleUpdatePassword = () => {
      if (newPassword.length < 4) {
          alert('Password must be at least 4 characters');
          return;
      }
      onUpdateSettings({ password: newPassword });
      setNewPassword('');
      alert('Password updated successfully!');
  };

  // --- RENDER LOCK SCREEN ---
  if (isLocked) {
      return (
        <div className="fixed inset-0 bg-gray-900/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl w-full max-w-sm p-8 shadow-2xl flex flex-col items-center animate-pop">
                <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-6 text-indigo-600">
                    <Lock size={40} />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Caregiver Access</h2>
                <p className="text-gray-500 mb-6 text-center">Enter password to manage settings</p>
                
                <form onSubmit={handleUnlock} className="w-full space-y-4">
                    <input 
                        type="password" 
                        placeholder="Enter password" 
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-center text-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        autoFocus
                    />
                    {errorMsg && <p className="text-red-500 text-xs text-center font-bold">{errorMsg}</p>}
                    
                    <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
                        <Unlock size={20} /> Unlock
                    </button>
                    <button type="button" onClick={onClose} className="w-full text-gray-400 text-sm font-bold mt-2">
                        Cancel
                    </button>
                </form>
                <p className="text-xs text-gray-300 mt-6">Default: 1234</p>
            </div>
        </div>
      );
  }

  // --- RENDER DASHBOARD ---
  return (
    <div className="fixed inset-0 bg-gray-900/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="bg-indigo-600 p-6 rounded-t-3xl flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-white text-2xl font-bold flex items-center gap-2">
            <Award className="text-yellow-300" />
            {UI_TEXT.dashboardTitle[language]}
          </h2>
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X size={28} />
          </button>
        </div>

        <div className="p-8 space-y-8">
          {/* 1. Progress Overview */}
          <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg">
             <h3 className="text-lg font-bold mb-4 opacity-90">Progress Overview</h3>
             <div className="grid grid-cols-4 gap-2 text-center">
                 <div>
                     <span className="block text-3xl font-black">{progress.totalSessions}</span>
                     <span className="text-xs opacity-70 uppercase font-bold">Sessions</span>
                 </div>
                 <div>
                     <span className="block text-3xl font-black">{progress.accuracy}%</span>
                     <span className="text-xs opacity-70 uppercase font-bold">Accuracy</span>
                 </div>
                 <div>
                     <span className="block text-3xl font-black">{progress.stars}</span>
                     <span className="text-xs opacity-70 uppercase font-bold">Stars</span>
                 </div>
                 <div>
                     <span className="block text-3xl font-black">{progress.dailyStreak}</span>
                     <span className="text-xs opacity-70 uppercase font-bold">Streak</span>
                 </div>
             </div>
          </div>

          {/* 2. AI Insight */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                 <Zap size={100} />
             </div>
             
             <h3 className="text-lg font-bold text-indigo-900 mb-2 flex items-center gap-2">
                 {UI_TEXT.aiInsight[language]}
                 <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full uppercase">Beta</span>
             </h3>

             {!insight ? (
                 <button 
                    onClick={handleGenerateInsight}
                    disabled={loading}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 active:scale-95 transition-all flex items-center gap-2 mt-4"
                 >
                     {loading ? (
                         <>
                            <RefreshCw className="animate-spin" size={20} />
                            {UI_TEXT.loading[language]}
                         </>
                     ) : (
                         <>
                            <BarChart2 size={20} />
                            {UI_TEXT.askAi[language]}
                         </>
                     )}
                 </button>
             ) : (
                 <div className="bg-white/80 p-6 rounded-xl border border-indigo-100 text-indigo-900 leading-relaxed animate-pop mt-2">
                     <p>{insight}</p>
                     <button 
                        onClick={() => setInsight(null)} 
                        className="text-xs text-indigo-500 underline mt-4 hover:text-indigo-700 font-bold"
                     >
                         Refresh Analysis
                     </button>
                 </div>
             )}
          </div>

          <div className="h-px bg-gray-100 my-4" />

          {/* 3. Custom Words */}
          <div>
              <div className="flex items-center gap-2 mb-4">
                  <Plus className="text-indigo-600" size={20} />
                  <h3 className="text-lg font-bold text-gray-800">Custom Words</h3>
              </div>
              
              <div className="flex gap-2 mb-4">
                  <input 
                      type="text" 
                      placeholder="Add a therapy word..." 
                      className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none"
                      value={newWord}
                      onChange={(e) => setNewWord(e.target.value)}
                  />
                  <button 
                    onClick={handleAddWord}
                    className="bg-indigo-600 text-white w-12 rounded-xl flex items-center justify-center hover:bg-indigo-700"
                  >
                      <Plus size={24} />
                  </button>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 min-h-[100px]">
                  {(!settings.customWords || settings.customWords.length === 0) ? (
                      <p className="text-gray-400 text-sm text-center italic mt-2">No custom words added yet.</p>
                  ) : (
                      <div className="flex flex-wrap gap-2">
                          {settings.customWords.map((word, idx) => (
                              <div key={idx} className="bg-white border border-gray-200 px-3 py-2 rounded-lg flex items-center gap-2 shadow-sm">
                                  <span className="font-bold text-gray-700">{word}</span>
                                  <button onClick={() => handleRemoveWord(idx)} className="text-red-400 hover:text-red-600">
                                      <Trash2 size={14} />
                                  </button>
                              </div>
                          ))}
                      </div>
                  )}
              </div>
          </div>

          {/* 4. Goal Setting */}
          <div>
              <div className="flex items-center gap-2 mb-4">
                  <Target className="text-orange-500" size={20} />
                  <h3 className="text-lg font-bold text-gray-800">Therapy Goal</h3>
              </div>
              <div className="flex gap-2">
                  <input 
                      type="text" 
                      placeholder="e.g. Practice 15 mins daily" 
                      className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 focus:border-orange-500 outline-none"
                      value={newGoal}
                      onChange={(e) => setNewGoal(e.target.value)}
                  />
                  <button 
                    onClick={handleSaveGoal}
                    className="bg-orange-500 text-white px-6 rounded-xl font-bold hover:bg-orange-600"
                  >
                      Save
                  </button>
              </div>
          </div>

          {/* 5. Password Management */}
          <div>
              <div className="flex items-center gap-2 mb-4">
                  <Settings className="text-gray-500" size={20} />
                  <h3 className="text-lg font-bold text-gray-800">Security</h3>
              </div>
              <div className="flex gap-2">
                  <input 
                      type="password" 
                      placeholder="New password (min 4 chars)" 
                      className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 focus:border-gray-400 outline-none"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <button 
                    onClick={handleUpdatePassword}
                    className="bg-gray-600 text-white px-4 rounded-xl font-bold hover:bg-gray-700 whitespace-nowrap"
                  >
                      Update Password
                  </button>
              </div>
          </div>

          {/* Lock Button */}
          <button 
             onClick={() => setIsLocked(true)}
             className="w-full bg-red-50 text-red-500 py-4 rounded-xl font-bold hover:bg-red-100 flex items-center justify-center gap-2 mt-8"
          >
              <Lock size={18} /> Lock Dashboard
          </button>

        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;

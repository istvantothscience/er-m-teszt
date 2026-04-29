import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizData } from '../data';
import { MessageCircleQuestion, Eye, ThumbsUp, Star, CheckCircle2, ChevronRight, RefreshCcw } from 'lucide-react';

interface ExplainQuizProps {
  onScorePoints: (points: number) => void;
  onComplete: () => void;
}

export default function ExplainQuiz({ onScorePoints, onComplete }: ExplainQuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [hasScoredTurn, setHasScoredTurn] = useState(false);

  const isCompleted = currentIndex >= quizData.length;

  if (isCompleted) {
    return (
      <div className="text-center py-12 flex flex-col items-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-24 h-24 bg-indigo-500 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-indigo-600/30">
          <CheckCircle2 className="w-12 h-12 text-white" />
        </motion.div>
        <h2 className="text-3xl font-bold text-white mb-4">Minden kérdésen túlvagytok!</h2>
        <p className="text-slate-300 mb-8 max-w-md mx-auto">Válaszoltatok az összes magyarázós kvízre. Lássuk a Mesterkihívást!</p>
        <button onClick={onComplete} className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold flex items-center gap-2 group transition-all">
          Tovább <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    );
  }

  const currentItem = quizData[currentIndex];
  // Determine roles based on index (even/odd)
  const isStudentA_Asking = currentIndex % 2 === 0;
  const asker = isStudentA_Asking ? 'A' : 'B';
  const replier = isStudentA_Asking ? 'B' : 'A';

  const handleScore = (points: number) => {
    onScorePoints(points);
    setHasScoredTurn(true);
  };

  const nextQuestion = () => {
    setCurrentIndex(prev => prev + 1);
    setShowAnswer(false);
    setHasScoredTurn(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8">
      
      {/* Header and Roles Tracker */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 md:p-6 bg-slate-800/60 rounded-2xl border border-slate-700">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-xl">
            <MessageCircleQuestion className="w-6 h-6" />
          </div>
          <div>
            <span className="text-sm text-slate-400 uppercase tracking-wider font-semibold">Aktuális Feladat</span>
            <h2 className="text-xl font-bold text-slate-200">Kérdés {currentIndex + 1} / {quizData.length}</h2>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className={`px-4 py-2 rounded-lg font-bold border-2 transition-colors ${asker === 'A' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
            Kérdez: Diák {asker}
          </div>
          <RefreshCcw className="w-5 h-5 text-slate-500" />
          <div className={`px-4 py-2 rounded-lg font-bold border-2 transition-colors ${replier === 'A' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
             Válaszol: Diák {replier}
          </div>
        </div>
      </div>

      {/* Main Card */}
      <div className="relative">
        <motion.div
          key={`q-${currentIndex}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Question Section */}
          <div className="mb-8">
            <div className="inline-block px-3 py-1 mb-4 border-l-2 border-amber-500 text-amber-500 text-sm font-bold uppercase tracking-wider bg-amber-500/10">
              Kérdés
            </div>
            <h3 className="text-2xl md:text-3xl font-medium text-white leading-snug">
              {currentItem.question}
            </h3>
            
            <div className="mt-6 p-4 bg-slate-900/50 rounded-xl border border-slate-700/50 flex flex-col gap-2">
               <p className="text-indigo-300 font-medium">Instrukció a csapathoz:</p>
               <p className="text-slate-400">
                 🗣️ <strong>{asker} diák</strong> olvassa fel a kérdést.<br/>
                 🤔 <strong>{replier} diák</strong> próbálja meg a saját szavaival elmagyarázni.
               </p>
            </div>
          </div>

          {/* Action to show answer */}
          {!showAnswer ? (
            <div className="flex justify-center mt-10">
              <button
                onClick={() => setShowAnswer(true)}
                className="flex items-center gap-2 px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-2xl font-semibold transition-all shadow-lg hover:shadow-xl"
              >
                <Eye className="w-5 h-5 text-amber-400" />
                Válasz felfedése
              </button>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-8 border-t border-slate-700 pt-8"
            >
              <div className="inline-block px-3 py-1 mb-4 border-l-2 border-emerald-500 text-emerald-400 text-sm font-bold uppercase tracking-wider bg-emerald-500/10">
                Hivatalos Válasz
              </div>
              <p className="text-xl text-slate-300 leading-relaxed bg-emerald-900/10 p-6 rounded-2xl border border-emerald-500/20">
                {currentItem.answer}
              </p>

              {/* Scoring UI */}
              {!hasScoredTurn ? (
                <div className="mt-10">
                  <p className="text-center text-slate-400 mb-4 font-medium">
                    Hogyan értékeled <strong>{replier} diák</strong> válaszát? 
                    (Döntse el <strong>{asker} diák</strong>!)
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button onClick={() => handleScore(0)} className="p-4 rounded-xl border-2 border-rose-500/50 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-semibold transition-all">
                      Nem volt jó (0 pont)
                    </button>
                    <button onClick={() => handleScore(1)} className="p-4 rounded-xl border-2 border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-semibold transition-all">
                      Részben jó (1 pont)
                    </button>
                    <button onClick={() => handleScore(3)} className="p-4 flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-500 bg-emerald-500 text-white hover:bg-emerald-400 hover:border-emerald-400 font-bold shadow-lg shadow-emerald-500/30 transition-all">
                      <Star className="w-5 h-5" /> Tökéletes (3 pont)
                    </button>
                  </div>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-10 flex flex-col items-center gap-6"
                >
                  <div className="text-emerald-400 font-bold flex items-center gap-2 bg-emerald-900/30 px-6 py-3 rounded-full border border-emerald-500/30">
                    <ThumbsUp className="w-5 h-5" />
                    Pontok elszámolva! Szép munka.
                  </div>
                  <button 
                    onClick={nextQuestion}
                    className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-indigo-600/30 transition-all"
                  >
                    Jöhet a következő kérdés
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

        </motion.div>
      </div>
    </div>
  );
}

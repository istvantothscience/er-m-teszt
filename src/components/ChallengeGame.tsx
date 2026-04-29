import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { challengeData } from '../data';
import { BrainCircuit, Check, X, ArrowRight, Zap } from 'lucide-react';

interface ChallengeGameProps {
  onScorePoints: (points: number) => void;
  onComplete: () => void;
}

export default function ChallengeGame({ onScorePoints, onComplete }: ChallengeGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const isCompleted = currentIndex >= challengeData.length;

  if (isCompleted) {
    return (
      <div className="text-center py-16 flex flex-col items-center">
        <motion.div 
          initial={{ scale: 0, rotate: -180 }} 
          animate={{ scale: 1, rotate: 0 }} 
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-32 h-32 bg-amber-500 rounded-full flex items-center justify-center mb-8 shadow-[0_0_60px_-15px_rgba(245,158,11,1)]"
        >
          <Zap className="w-16 h-16 text-white" />
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Kihívás Teljesítve!</h2>
        <p className="text-xl text-slate-300 mb-10 max-w-lg mx-auto">
          Gratulálunk! Remekül dolgoztatok együtt. Vessetek egy pillantást a megszerzett pontjaitokra!
        </p>
        <button 
          onClick={onComplete} 
          className="px-10 py-4 bg-amber-500 hover:bg-amber-400 text-slate-900 rounded-2xl font-bold text-lg shadow-xl shadow-amber-500/20 transition-all hover:scale-105"
        >
          Vissza a főmenübe
        </button>
      </div>
    );
  }

  const currentItem = challengeData[currentIndex];
  const isCorrect = isAnswered && selectedOption === currentItem.correctOptionIndex;

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === currentItem.correctOptionIndex) {
      onScorePoints(10); // Harder questions -> more points
    } else {
      onScorePoints(-3); // Penalty for wrong answers
    }
  };

  const nextQuestion = () => {
    setCurrentIndex(prev => prev + 1);
    setIsAnswered(false);
    setSelectedOption(null);
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-8">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-amber-500/20 text-amber-500 rounded-xl relative overflow-hidden group">
            <Zap className="w-8 h-8 relative z-10 drop-shadow-md" />
            <div className="absolute inset-0 bg-amber-500/20 blur-xl group-hover:bg-amber-500/40 transition-colors"></div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-100 tracking-tight">Mesterkihívás</h2>
            <p className="text-slate-400 font-medium tracking-wide">Számítsátok ki, vagy gondoljátok végig közösen!</p>
          </div>
        </div>
        
        <div className="hidden md:flex gap-2">
          {challengeData.map((_, i) => (
            <div 
              key={`dot-${i}`} 
              className={`w-3 h-3 rounded-full transition-colors ${
                i === currentIndex ? 'bg-amber-500' : i < currentIndex ? 'bg-emerald-500' : 'bg-slate-700'
              }`} 
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Problem */}
        <div className="lg:col-span-12 xl:col-span-12">
          <motion.div
            key={`chal-${currentIndex}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="p-8 md:p-10 border-b border-slate-700">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 font-bold text-white shadow-inner">
                  {currentIndex + 1}
                </span>
                <span className="text-indigo-400 font-semibold uppercase tracking-widest text-sm">
                  Feladat
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-medium text-white leading-relaxed">
                {currentItem.question}
              </h3>
            </div>

            <div className="p-8 md:p-10 bg-slate-900/50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentItem.options.map((option, idx) => {
                  
                  let stateClass = "bg-slate-800 border-slate-700 text-slate-200 hover:bg-indigo-900/40 hover:border-indigo-500/50";
                  
                  if (isAnswered) {
                    if (idx === currentItem.correctOptionIndex) {
                      stateClass = "bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/20";
                    } else if (idx === selectedOption) {
                      stateClass = "bg-rose-900 border-rose-500/50 text-rose-200";
                    } else {
                      stateClass = "bg-slate-800/50 border-slate-700/50 text-slate-500 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={`opt-${idx}`}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className={`relative p-6 text-left rounded-2xl border-2 transition-all duration-300 font-medium text-lg leading-snug group ${stateClass}`}
                    >
                      {option}
                      {isAnswered && idx === currentItem.correctOptionIndex && (
                        <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-emerald-100" />
                      )}
                      {isAnswered && idx === selectedOption && idx !== currentItem.correctOptionIndex && (
                        <X className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
                    className="overflow-hidden"
                  >
                    <div className={`p-6 rounded-2xl border flex flex-col gap-4 ${isCorrect ? 'bg-emerald-900/20 border-emerald-500/30' : 'bg-rose-900/20 border-rose-500/30'}`}>
                      <h4 className={`text-xl font-bold flex items-center gap-2 ${isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {isCorrect ? (
                          <><Check className="w-6 h-6" /> Helyes válasz! (+10 pont)</>
                        ) : (
                          <><X className="w-6 h-6" /> Sajnos nem jó. (-3 pont)</>
                        )}
                      </h4>
                      <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                        <p className="text-slate-300">
                          <span className="text-amber-400 font-semibold mr-2">Magyarázat:</span>
                          {currentItem.explanation}
                        </p>
                      </div>
                      <div className="flex justify-end mt-2">
                        <button 
                          onClick={nextQuestion}
                          className="px-6 py-3 bg-white hover:bg-slate-200 text-slate-900 font-bold rounded-xl transition-colors flex items-center gap-2"
                        >
                          Következő <ArrowRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

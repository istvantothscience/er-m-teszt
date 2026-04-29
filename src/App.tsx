import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb, Info, Gamepad2, GraduationCap, Zap, Play } from 'lucide-react';

import TeacherInstructions from './components/TeacherInstructions';
import MatchGame from './components/MatchGame';
import ExplainQuiz from './components/ExplainQuiz';
import ChallengeGame from './components/ChallengeGame';

type GameSection = 'menu' | 'match' | 'quiz' | 'challenge';

export default function App() {
  const [score, setScore] = useState(0);
  const [activeSection, setActiveSection] = useState<GameSection>('menu');
  const [showInstructions, setShowInstructions] = useState(false);

  const handleScorePoints = (points: number) => {
    setScore(prev => prev + points);
  };

  const handleCompleteSection = () => {
    setActiveSection('menu');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans overflow-x-hidden">
      
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveSection('menu')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
              Fizika Kaland: AC & Trafó
            </h1>
          </div>

          <div className="flex items-center gap-4 md:gap-8">
            <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-full border border-slate-700">
              <span className="text-slate-400 font-medium">Csapatpontszám:</span>
              <motion.span 
                key={score}
                initial={{ scale: 1.5, color: '#10b981' }}
                animate={{ scale: 1, color: '#f8fafc' }}
                className="text-xl font-bold font-mono"
              >
                {score}
              </motion.span>
            </div>
            
            <button 
              onClick={() => setShowInstructions(true)}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <Info className="w-5 h-5" />
              <span className="hidden md:inline font-medium">Tanári Instrukciók</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
        <AnimatePresence mode="wait">
          {activeSection === 'menu' && (
            <motion.div 
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full flex justify-center"
            >
              <div className="max-w-4xl w-full">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-white">
                    Páros kaland a váltakozó áram világában!
                  </h2>
                  <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                    Készen álltok a kihívásokra? Válasszatok egy játékmódot. Célszerű balról jobbra haladni a maximális tudás megszerzéséért.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Module 1 */}
                  <div 
                    onClick={() => setActiveSection('match')}
                    className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-3xl p-8 transition-all hover:bg-slate-800 hover:shadow-2xl hover:shadow-emerald-900/20"
                  >
                    <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/30 group-hover:scale-110 transition-transform">
                      <Gamepad2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">1. Fogalompárosító</h3>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                      Melegítsetek be! Párosítsátok össze a fizikai fogalmakat a helyes jelentésükkel. Ne hibázzatok, mert pontot vontok le magatoktól!
                    </p>
                    <div className="flex items-center text-emerald-400 font-bold group-hover:gap-3 gap-2 transition-all">
                      <Play className="w-5 h-5 fill-current" /> Indítás
                    </div>
                  </div>

                  {/* Module 2 */}
                  <div 
                    onClick={() => setActiveSection('quiz')}
                    className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-3xl p-8 transition-all hover:bg-slate-800 hover:shadow-2xl hover:shadow-indigo-900/20"
                  >
                    <div className="w-14 h-14 bg-indigo-500/20 text-indigo-400 rounded-2xl flex items-center justify-center mb-6 border border-indigo-500/30 group-hover:scale-110 transition-transform">
                      <GraduationCap className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">2. Páros Kvíz</h3>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                      Egyikőtök kérdez, a másik válaszol! Próbáljátok meg saját szavakkal elmagyarázni a jelenségeket, majd értékeljétek a választ.
                    </p>
                    <div className="flex items-center text-indigo-400 font-bold group-hover:gap-3 gap-2 transition-all">
                      <Play className="w-5 h-5 fill-current" /> Indítás
                    </div>
                  </div>

                  {/* Module 3 */}
                  <div 
                    onClick={() => setActiveSection('challenge')}
                    className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-3xl p-8 transition-all hover:bg-slate-800 hover:shadow-2xl hover:shadow-amber-900/20"
                  >
                    <div className="w-14 h-14 bg-amber-500/20 text-amber-500 rounded-2xl flex items-center justify-center mb-6 border border-amber-500/30 group-hover:scale-110 transition-transform">
                      <Zap className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">3. Mesterkihívás</h3>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                      Számolások és elgondolkodtató kérdések. Itt fog a legtöbb pont gyűlni, de csak ha tényleg értitek a transzformátor működését!
                    </p>
                    <div className="flex items-center text-amber-500 font-bold group-hover:gap-3 gap-2 transition-all">
                      <Play className="w-5 h-5 fill-current" /> Indítás
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'match' && (
            <motion.div key="match" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <MatchGame onScorePoints={handleScorePoints} onComplete={handleCompleteSection} />
            </motion.div>
          )}

          {activeSection === 'quiz' && (
            <motion.div key="quiz" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <ExplainQuiz onScorePoints={handleScorePoints} onComplete={handleCompleteSection} />
            </motion.div>
          )}

          {activeSection === 'challenge' && (
            <motion.div key="challenge" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <ChallengeGame onScorePoints={handleScorePoints} onComplete={handleCompleteSection} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Overlays */}
      <AnimatePresence>
        {showInstructions && <TeacherInstructions onClose={() => setShowInstructions(false)} />}
      </AnimatePresence>
      
    </div>
  );
}

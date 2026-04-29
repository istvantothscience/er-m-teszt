import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { matcherData, ConceptMatch } from '../data';
import { Check, X } from 'lucide-react';

interface MatchGameProps {
  onScorePoints: (points: number) => void;
  onComplete: () => void;
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function MatchGame({ onScorePoints, onComplete }: MatchGameProps) {
  const [concepts, setConcepts] = useState<ConceptMatch[]>([]);
  const [definitions, setDefinitions] = useState<ConceptMatch[]>([]);
  
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null);
  const [selectedDefinition, setSelectedDefinition] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  
  const [errorShake, setErrorShake] = useState(false);

  useEffect(() => {
    // Shuffle both lists initially so they are visually random
    const shuffledConcepts = shuffleArray([...matcherData]);
    const shuffledDefs = shuffleArray([...matcherData]);
    setConcepts(shuffledConcepts);
    setDefinitions(shuffledDefs);
  }, []);

  useEffect(() => {
    if (selectedConcept && selectedDefinition) {
      if (selectedConcept === selectedDefinition) {
        // Match!
        setMatchedIds((prev) => [...prev, selectedConcept]);
        setSelectedConcept(null);
        setSelectedDefinition(null);
        onScorePoints(5); // +5 points for correct match
      } else {
        // Mismatch!
        setErrorShake(true);
        onScorePoints(-2); // Penalty
        setTimeout(() => {
          setSelectedConcept(null);
          setSelectedDefinition(null);
          setErrorShake(false);
        }, 800);
      }
    }
  }, [selectedConcept, selectedDefinition, onScorePoints]);

  useEffect(() => {
    if (matchedIds.length === matcherData.length && matcherData.length > 0) {
      // Game completed
      setTimeout(onComplete, 2000); // Wait 2s then bounce out
    }
  }, [matchedIds, onComplete]);

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-100 tracking-tight">Fogalompárosító</h2>
        <p className="text-slate-400 text-lg">A csapat közösen vitassa meg! Kattints a fogalomra, majd a hozzá tartozó definícióra.</p>
      </div>

      <motion.div 
        animate={errorShake ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16"
      >
        {/* Left Column: Concepts */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xl font-semibold text-indigo-400 mb-2 pl-2 border-l-4 border-indigo-500">Fogalmak</h3>
          {concepts.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedConcept === item.id;
            
            return (
              <motion.button
                key={`c-${item.id}`}
                whileHover={!isMatched ? { scale: 1.02 } : {}}
                whileTap={!isMatched ? { scale: 0.98 } : {}}
                onClick={() => !isMatched && setSelectedConcept(item.id)}
                disabled={isMatched}
                className={`
                  relative p-4 text-left rounded-xl border-2 transition-all duration-300 overflow-hidden
                  ${isMatched 
                    ? 'bg-emerald-900/20 border-emerald-500/30 text-emerald-300 opacity-60 cursor-default' 
                    : isSelected
                      ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/30 ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900'
                      : 'bg-slate-800 border-slate-700 text-slate-200 hover:border-indigo-500/50 hover:bg-slate-750'
                  }
                `}
              >
                {isMatched && <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500" />}
                <span className="font-medium text-lg">{item.concept}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Right Column: Definitions */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xl font-semibold pl-2 mb-2 border-l-4 text-emerald-400 border-emerald-500">Magyarázatok</h3>
          {definitions.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedDefinition === item.id;
            
            return (
              <motion.button
                key={`d-${item.id}`}
                whileHover={!isMatched ? { scale: 1.02 } : {}}
                whileTap={!isMatched ? { scale: 0.98 } : {}}
                onClick={() => !isMatched && setSelectedDefinition(item.id)}
                disabled={isMatched}
                className={`
                  relative p-4 text-left rounded-xl border-2 transition-all duration-300
                  ${isMatched 
                    ? 'bg-emerald-950/40 border-emerald-500/20 text-emerald-400/60 opacity-60 cursor-default' 
                    : isSelected
                      ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/30 ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-900'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-emerald-500/50 hover:bg-slate-750'
                  }
                `}
              >
                {isMatched && <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500" />}
                <span className="leading-relaxed">{item.definition}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Completion Message */}
      {matchedIds.length === matcherData.length && matcherData.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-emerald-900/40 border border-emerald-500/30 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold text-emerald-400 mb-2">Minden párosítás sikeres!</h3>
          <p className="text-emerald-200">Nagyszerű munka! Készüljetek a következő kihívásra...</p>
        </motion.div>
      )}
    </div>
  );
}

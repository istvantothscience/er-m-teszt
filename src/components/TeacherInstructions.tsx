import { X } from 'lucide-react';
import { motion } from 'motion/react';

interface TeacherInstructionsProps {
  onClose: () => void;
}

export default function TeacherInstructions({ onClose }: TeacherInstructionsProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden shadow-indigo-900/20"
      >
        <div className="flex items-center justify-between p-6 bg-slate-800/50 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-slate-100">Tanári Instrukciók</h2>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-6 text-slate-300">
          <section>
            <h3 className="text-lg font-semibold text-indigo-400 mb-2">Célkitűzés</h3>
            <p>
              A játék célja, hogy a 8. osztályos diákok elmélyítsék tudásukat a váltakozó áramról és a transzformátorról interaktív, páros "co-op" formában. Az alkalmazás kivetítve, vagy páronként egy eszközön/tableten használható.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-emerald-400 mb-2">Páros munka szabályai</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>A diákok alakítsanak párokat ("A" és "B" diák).</li>
              <li>A <strong>Fogalompárosítóban</strong> közösen dolgozva kell megtalálniuk a helyes kapcsolódásokat. Hibázás esetén pontot veszítenek!</li>
              <li>A <strong>Páros Kvízben</strong> az alkalmazás mindig kiírja, hogy kinek kell kérdeznie és kinek kell válaszolnia. Az "A" diák felolvassa a kérdést, "B" válaszol, majd az "A" diák értékeli a hallottakat a megoldás alapján. Másik kérdésnél cserélnek.</li>
              <li>A <strong>Mesterkihívásban</strong> számolásos és gondolkodtató feladatok következnek, amelyeket 1 percen belül közösen kell megoldaniuk.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-amber-400 mb-2">Pontozás és Értékelés</h3>
            <p>
              A rendszer folyamatosan számolja a csapat pontjait a bal felső sarokban. A helyes válaszokért plusz pont, a hibákért pontlevonás jár. Az óra végén a legtöbb pontot elérő páros(ok) kaphatnak dicséretet vagy jutalmat.
            </p>
          </section>
        </div>

        <div className="p-6 bg-slate-800/50 border-t border-slate-700 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-colors"
          >
            Értettem, kezdjük játékot!
          </button>
        </div>
      </motion.div>
    </div>
  );
}

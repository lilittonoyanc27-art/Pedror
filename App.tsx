import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  BookOpen, 
  Trophy,
  Zap,
  ArrowRight
} from 'lucide-react';
import { AppScreen } from './types';

// Components
import RulesView from './RulesView';
import GameView from './GameView';
import PedroCharacter from './PedroCharacter';

function NavButton({ active, icon, label, onClick }: { active: boolean, icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 rounded-full font-black uppercase tracking-widest text-[10px] sm:text-xs transition-all ${
        active 
          ? 'bg-rose-600 text-white shadow-lg shadow-rose-200' 
          : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'
      }`}
    >
      {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-4 h-4 shrink-0' })}
      <span className={active ? 'block' : 'hidden sm:block'}>{label}</span>
    </button>
  );
}

function MainMenu({ setScreen }: { setScreen: (s: AppScreen) => void }) {
  return (
    <div className="flex flex-col items-center gap-12 sm:gap-20 py-12 sm:py-20 text-center">
      <div className="text-center space-y-6 max-w-3xl px-4 relative">
        <PedroCharacter expression="happy" size="lg" />
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-8xl md:text-9xl font-black text-slate-950 tracking-tighter uppercase italic leading-none">
            Պեդրոյի <span className="text-rose-600">Մաթեմը</span>
          </h1>
          <p className="text-sm sm:text-2xl md:text-3xl font-bold text-rose-600 uppercase tracking-[0.1em] sm:tracking-[0.3em]">
            ԽԱՂԱԼՈՎ ՍՈՎՈՐԵՆՔ
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 w-full max-w-2xl px-4">
        <motion.button
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setScreen('game')}
          className="group relative overflow-hidden bg-slate-900 p-6 sm:p-12 rounded-[32px] sm:rounded-[64px] shadow-2xl text-left border-b-[8px] sm:border-b-[12px] border-black/20"
        >
          <div className="relative z-10 flex items-center gap-4 sm:gap-8">
            <div className="p-4 sm:p-6 bg-white/20 rounded-[20px] sm:rounded-[32px] backdrop-blur-md shadow-inner shrink-0">
              <Gamepad2 className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <div className="space-y-1 sm:space-y-2 flex-1">
              <h3 className="text-2xl sm:text-5xl font-black text-white italic uppercase tracking-tighter leading-tight">Սկսել Խաղը</h3>
              <p className="text-white/60 text-sm sm:text-lg font-medium">Փորձիր լուծել որքան հնարավոր է շատ:</p>
            </div>
            <ArrowRight className="w-8 h-8 text-white opacity-40 group-hover:opacity-100 transition-opacity hidden sm:block" />
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setScreen('rules')}
          className="group relative overflow-hidden bg-white p-6 sm:p-12 rounded-[32px] sm:rounded-[64px] shadow-xl text-left border-2 border-slate-100 border-b-[8px] sm:border-b-[12px] border-slate-200"
        >
          <div className="relative z-10 flex items-center gap-4 sm:gap-8">
            <div className="p-4 sm:p-6 bg-rose-50 rounded-[20px] sm:rounded-[32px] shadow-inner shrink-0">
              <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-rose-600" />
            </div>
            <div className="space-y-1 sm:space-y-2 flex-1">
              <h3 className="text-2xl sm:text-5xl font-black text-slate-900 italic uppercase tracking-tighter leading-tight">Կանոններ</h3>
              <p className="text-slate-400 text-sm sm:text-lg font-medium">Ինչպես խաղալ և հաղթել:</p>
            </div>
            <ArrowRight className="w-8 h-8 text-slate-200 group-hover:text-rose-600 transition-colors hidden sm:block" />
          </div>
        </motion.button>
      </div>

      <div className="flex gap-4">
        {[Zap, Trophy, Zap].map((Icon, i) => (
          <div key={i} className="w-12 h-12 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-slate-100 odd:rotate-6 even:-rotate-6">
             <Icon className="w-6 h-6 text-rose-600" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('menu');

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans selection:bg-rose-100 selection:text-rose-600 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-rose-50 rounded-full blur-[120px] opacity-60" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[120px] opacity-40" />
      </div>

      <header className="sticky top-0 z-50 px-4 sm:px-8 py-6">
        <nav className="max-w-4xl mx-auto flex items-center justify-between bg-white/80 backdrop-blur-xl border-2 border-white p-3 rounded-[32px] shadow-2xl shadow-slate-200/50">
          <button 
            onClick={() => setScreen('menu')}
            className="flex items-center gap-4 px-4 h-full"
          >
            <div className="w-10 h-10 bg-rose-600 rounded-2xl flex items-center justify-center shadow-lg shadow-rose-200 rotate-3">
              <span className="text-white font-black text-xl italic">P</span>
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tighter uppercase italic hidden md:block">PEDRO MATH</span>
          </button>
          
          <div className="flex items-center gap-2">
            <NavButton 
              active={screen === 'menu'} 
              icon={<Trophy />} 
              label="Մենյու" 
              onClick={() => setScreen('menu')} 
            />
            <NavButton 
              active={screen === 'rules'} 
              icon={<BookOpen />} 
              label="Կանոններ" 
              onClick={() => setScreen('rules')} 
            />
            <NavButton 
              active={screen === 'game'} 
              icon={<Gamepad2 />} 
              label="Խաղալ" 
              onClick={() => setScreen('game')} 
            />
          </div>
        </nav>
      </header>

      <main className="px-4 py-8 max-w-7xl mx-auto relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 150 }}
          >
            {screen === 'menu' && <MainMenu setScreen={setScreen} />}
            {screen === 'rules' && <RulesView onBack={() => setScreen('game')} />}
            {screen === 'game' && <GameView onBack={() => setScreen('menu')} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="px-4 py-12 text-center">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">
           &copy; 2026 ՊԵԴՐՈՅԻ ՄԱԹԵՄԱՏԻԿԱԿԱՆ ԱՐԿԱԾՆԵՐԸ
        </p>
      </footer>
    </div>
  );
}


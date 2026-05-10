import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { generateProblem } from './utils';
import { MathProblem, AppScreen } from './types';
import PedroCharacter from './PedroCharacter';
import { Clock, Trophy, Zap, RotateCcw, Home, Star } from 'lucide-react';

interface GameViewProps {
  onBack: () => void;
}

export default function GameView({ onBack }: GameViewProps) {
  const [problem, setProblem] = useState<MathProblem>(generateProblem('easy'));
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [problemsSolved, setProblemsSolved] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [pedroExpression, setPedroExpression] = useState<'happy' | 'thinking' | 'surprised' | 'sad'>('thinking');

  const getDifficulty = useCallback(() => {
    if (problemsSolved > 30) return 'hard';
    if (problemsSolved > 10) return 'medium';
    return 'easy';
  }, [problemsSolved]);

  const nextProblem = useCallback(() => {
    setProblem(generateProblem(getDifficulty()));
    setFeedback(null);
    setPedroExpression('thinking');
  }, [getDifficulty]);

  useEffect(() => {
    if (timeLeft > 0 && !isFinished) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setIsFinished(true);
    }
  }, [timeLeft, isFinished]);

  const handleAnswer = (option: number) => {
    if (feedback) return;

    if (option === problem.answer) {
      setFeedback('correct');
      setPedroExpression('happy');
      setScore(s => s + (10 * (streak + 1)));
      setStreak(s => s + 1);
      setProblemsSolved(p => p + 1);
      // Extra time bonus for correct answer
      setTimeLeft(t => Math.min(t + 2, 45));
      setTimeout(nextProblem, 800);
    } else {
      setFeedback('wrong');
      setPedroExpression('sad');
      setStreak(0);
      // Small penalty
      setTimeLeft(t => Math.max(t - 3, 0));
      setTimeout(nextProblem, 1200);
    }
  };

  if (isFinished) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto bg-white p-12 rounded-[64px] shadow-2xl text-center space-y-8 border-4 border-slate-900"
      >
        <PedroCharacter expression={score > 100 ? 'happy' : 'sad'} size="md" />
        
        <div className="space-y-2">
          <h2 className="text-5xl font-black text-slate-900 italic tracking-tighter uppercase">Խաղը Ավարտվեց:</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Քո Արդյունքը</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="bg-slate-50 p-6 rounded-[32px] border border-slate-100">
              <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <p className="text-3xl font-black text-rose-600">{score}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Միավոր</p>
           </div>
           <div className="bg-slate-50 p-6 rounded-[32px] border border-slate-100">
              <Zap className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <p className="text-3xl font-black text-slate-900">{problemsSolved}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Լուծված</p>
           </div>
        </div>

        <div className="grid gap-4 pt-4">
          <button 
            onClick={() => {
              setIsFinished(false);
              setScore(0);
              setStreak(0);
              setTimeLeft(30);
              setProblemsSolved(0);
              nextProblem();
            }}
            className="flex items-center justify-center gap-3 bg-rose-600 text-white p-6 rounded-[32px] font-black uppercase tracking-widest hover:bg-slate-900 transition-colors shadow-xl"
          >
            <RotateCcw className="w-6 h-6" />
            Նորից փորձել
          </button>
          <button 
            onClick={onBack}
            className="flex items-center justify-center gap-3 bg-slate-100 text-slate-600 p-6 rounded-[32px] font-black uppercase tracking-widest hover:bg-slate-200 transition-colors"
          >
            <Home className="w-6 h-6" />
            Գլխավոր Մենյու
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 sm:space-y-12 pb-20 px-4">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-6 bg-white p-6 rounded-[32px] shadow-xl border border-slate-100">
         <div className="flex items-center gap-4">
            <div className={`p-3 rounded-2xl ${timeLeft < 10 ? 'bg-rose-100 text-rose-600 animate-pulse' : 'bg-blue-100 text-blue-600'}`}>
               <Clock className="w-6 h-6" />
            </div>
            <div className="text-left">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Ժամանակ</span>
               <p className={`text-2xl font-black italic leading-none ${timeLeft < 10 ? 'text-rose-600' : 'text-slate-900'}`}>{timeLeft}վ</p>
            </div>
         </div>

         <div className="flex gap-4">
            <div className="text-right">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Միավոր</span>
              <p className="text-2xl font-black text-rose-600 italic leading-none">{score}</p>
            </div>
            <div className="w-px h-10 bg-slate-100" />
            <div className="text-right">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Streak</span>
              <p className="text-2xl font-black text-blue-600 italic leading-none">x{streak}</p>
            </div>
         </div>
      </div>

      <div className="relative pt-12 sm:pt-20">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
            <PedroCharacter expression={pedroExpression} size="sm" />
         </div>
         
         <motion.div 
           key={problem.id}
           initial={{ opacity: 0, scale: 0.9, y: 20 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           className="bg-slate-900 p-6 sm:p-16 rounded-[40px] sm:rounded-[64px] shadow-2xl text-center space-y-4 relative overflow-hidden"
         >
           <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-rose-600 via-rose-400 to-rose-600" />
           <p className="text-3xl sm:text-7xl font-black text-white italic tracking-tighter leading-tight break-words">
             {problem.question}
           </p>
           
           <AnimatePresence>
             {streak > 1 && (
               <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/10"
               >
                 <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                 <span className="text-white text-xs font-black uppercase italic">Streak Bonus x{streak}!</span>
               </motion.div>
             )}
           </AnimatePresence>
         </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        {problem.options.map((option) => {
          const isSelected = feedback && option === (feedback === 'correct' ? problem.answer : option);
          const isCorrect = option === problem.answer;
          
          return (
            <motion.button
              key={option}
              whileHover={!feedback ? { scale: 1.05 } : {}}
              whileTap={!feedback ? { scale: 0.95 } : {}}
              onClick={() => handleAnswer(option)}
              disabled={!!feedback}
              className={`
                relative p-4 sm:p-10 rounded-[24px] sm:rounded-[48px] border-4 text-2xl sm:text-5xl font-black italic transition-all shadow-xl
                ${!feedback ? 'bg-white border-slate-100 text-slate-900 hover:border-rose-600 hover:shadow-2xl' : ''}
                ${feedback === 'correct' && isCorrect ? 'bg-green-500 border-green-600 text-white shadow-green-200' : ''}
                ${feedback === 'wrong' && option === problem.answer ? 'bg-emerald-100 border-emerald-500 text-emerald-800' : ''}
                ${feedback === 'wrong' && !isCorrect ? 'bg-rose-500 border-rose-600 text-white shadow-rose-200 opacity-50' : ''}
              `}
            >
              {option}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

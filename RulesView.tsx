import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Plus, Minus, X, Divide, Zap, Trophy, Brain } from 'lucide-react';
import PedroCharacter from './PedroCharacter';

export default function RulesView({ onBack }: { onBack: () => void }) {
  const rules = [
    {
      icon: <Zap className="text-yellow-500" />,
      title: "Արագություն",
      desc: "Պատասխանիր հարցերին որքան հնարավոր է արագ: Ժամանակը սահմանափակ է:"
    },
    {
      icon: <Plus className="text-blue-500" />,
      title: "Գործողություններ",
      desc: "Լուծիր գումարման, հանման, բազմապատկման և բաժանման խնդիրներ:"
    },
    {
      icon: <Trophy className="text-orange-500" />,
      title: "Միավորներ",
      desc: "Ստացիր ավելի շատ միավորներ ճիշտ պատասխանների շարքի (streak) համար:"
    },
    {
      icon: <Brain className="text-purple-500" />,
      title: "Բարդություն",
      desc: "Խաղի ընթացքում խնդիրները դառնում են ավելի բարդ:"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-6"
      >
        <PedroCharacter expression="happy" size="md" />
        <h2 className="text-4xl sm:text-6xl font-black text-slate-900 italic tracking-tighter uppercase">Խաղի Կանոնները</h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 px-4">
        {rules.map((rule, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 sm:p-8 rounded-[32px] sm:rounded-[40px] shadow-xl border-2 border-slate-100 flex items-start gap-4 sm:gap-6 hover:border-rose-200 transition-colors"
          >
            <div className="p-3 sm:p-4 bg-slate-50 rounded-[16px] sm:rounded-[20px] shrink-0">
              {React.cloneElement(rule.icon as React.ReactElement<any>, { className: 'w-6 h-6 sm:w-8 sm:h-8' })}
            </div>
            <div className="space-y-1 sm:space-y-2">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 uppercase italic leading-tight">{rule.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed text-sm sm:text-base">{rule.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center pt-8">
        <button
          onClick={onBack}
          className="bg-slate-900 text-white px-12 py-6 rounded-[32px] font-black uppercase tracking-widest hover:bg-rose-600 transition-colors shadow-2xl shadow-rose-200"
        >
          Հասկացա՛, սկսենք
        </button>
      </div>
    </div>
  );
}

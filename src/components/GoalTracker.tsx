import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../lib/utils';
import { Target, TrendingUp, Plus, Flag } from 'lucide-react';
import { motion } from 'motion/react';

export default function GoalTracker() {
  const { goals, addGoal, currency } = useApp();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-10">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#0A0A0A] border border-zinc-800 flex items-center justify-center">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-black text-2xl text-white italic tracking-tight">Venture Targets</h3>
            <p className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Long-term Capital Preservation</p>
          </div>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="p-3 bg-zinc-800 hover:bg-zinc-700 rounded-2xl transition-colors border border-zinc-700 shadow-sm"
        >
          <Plus className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {goals.length === 0 && !showForm && (
          <div className="col-span-2 py-16 text-center border-2 border-dashed border-zinc-800 rounded-[2.5rem]">
            <p className="text-xs font-black uppercase tracking-widest text-zinc-600">No active ventures being tracked</p>
          </div>
        )}

        {goals.map(goal => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          return (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              key={goal.id} 
              className="p-8 rounded-[2.5rem] border border-zinc-800 bg-[#0A0A0A] hover:border-zinc-600 transition-all cursor-pointer group shadow-xl"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-full border border-zinc-800 bg-zinc-900 flex items-center justify-center relative">
                    <Flag className="w-6 h-6 text-white" />
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle
                        cx="32"
                        cy="32"
                        r="30"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="transparent"
                        className="text-white"
                        strokeDasharray={2 * Math.PI * 30}
                        strokeDashoffset={2 * Math.PI * 30 * (1 - progress / 100)}
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-black text-2xl text-white tracking-tighter italic">{goal.name}</h4>
                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mt-1">
                      Cap: {formatCurrency(goal.targetAmount, goal.currency)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-black text-white italic tracking-tighter">{progress.toFixed(1)}%</p>
                  <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Realized</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-zinc-800/50">
                <p className="text-xs font-bold text-zinc-400">
                  Current Liquidity: <span className="text-white font-black">{formatCurrency(goal.currentAmount, goal.currency)}</span>
                </p>
                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest shadow-[0_0_12px_rgba(16,185,129,0.1)]">
                  <TrendingUp className="w-3 h-3" />
                  Positive Trend
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {showForm && <GoalForm onClose={() => setShowForm(false)} />}
    </div>
  );
}

function GoalForm({ onClose }: { onClose: () => void }) {
  const { addGoal, currency } = useApp();
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !target) return;
    addGoal({
      name,
      targetAmount: parseFloat(target),
      currentAmount: 0,
      currency,
    });
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mt-8 p-10 rounded-[2.5rem] border border-zinc-700 bg-zinc-800/30 shadow-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2 px-1">Goal Designation</label>
          <input 
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="PROJECT ALPHA"
            className="w-full bg-[#0A0A0A] border border-zinc-700 text-white rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:border-white transition-colors uppercase placeholder:text-zinc-800"
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2 px-1">Capital Requirement</label>
          <input 
            type="number"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="0.00"
            className="w-full bg-[#0A0A0A] border border-zinc-700 text-white rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:border-white transition-colors placeholder:text-zinc-800"
          />
        </div>
        <div className="flex gap-4">
          <button 
            type="submit"
            className="flex-1 py-4 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-zinc-200 transition-all active:scale-[0.98]"
          >
            Launch Venture
          </button>
          <button 
            type="button"
            onClick={onClose}
            className="px-8 py-4 bg-zinc-800 text-zinc-400 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-zinc-700 transition-all"
          >
            Abort
          </button>
        </div>
      </form>
    </motion.div>
  );
}

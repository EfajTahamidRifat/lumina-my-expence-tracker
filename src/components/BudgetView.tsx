import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Category } from '../types';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../constants';
import { formatCurrency } from '../lib/utils';
import { Plus, Target, PieChart } from 'lucide-react';
import { motion } from 'motion/react';

export default function BudgetView() {
  const { budgets, expenses, addBudget, currency } = useApp();
  const [showForm, setShowForm] = useState(false);

  const getCategorySpending = (category: Category) => {
    return expenses
      .filter(e => e.category === category)
      .reduce((sum, e) => sum + e.amount, 0);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-10">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#0A0A0A] border border-zinc-800 flex items-center justify-center">
            <PieChart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-black text-2xl text-white italic tracking-tight">Threshold Config</h3>
            <p className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Resource Allocation Monitoring</p>
          </div>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="p-3 bg-zinc-800 hover:bg-zinc-700 rounded-2xl transition-colors border border-zinc-700 shadow-sm"
        >
          <Plus className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {budgets.length === 0 && !showForm && (
          <div className="col-span-2 py-16 text-center border-2 border-dashed border-zinc-800 rounded-[2.5rem]">
            <p className="text-xs font-black uppercase tracking-widest text-zinc-600">No active thresholds established</p>
          </div>
        )}

        {budgets.map(budget => {
          const spent = getCategorySpending(budget.category);
          const percent = Math.min(100, (spent / budget.limit) * 100);
          const color = CATEGORY_COLORS[budget.category];
          const Icon = CATEGORY_ICONS[budget.category];
          
          return (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key={budget.id} 
              className="p-6 rounded-[2rem] border border-zinc-800 bg-zinc-800/20 hover:bg-zinc-800/40 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center border border-zinc-700/50"
                    style={{ backgroundColor: `${color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <span className="text-base font-black text-white tracking-tight italic">{budget.category}</span>
                </div>
                <span className="text-[10px] font-black text-zinc-400 tabular-nums uppercase tracking-widest">
                  {formatCurrency(spent, currency)} / {formatCurrency(budget.limit, currency)}
                </span>
              </div>
              <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden border border-zinc-700">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: color }}
                />
              </div>
              <div className="flex justify-between mt-3">
                <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">
                  {percent.toFixed(1)}% Capacity
                </p>
                {percent > 90 ? (
                  <p className="text-[10px] text-rose-500 font-black uppercase tracking-widest animate-pulse">Critical Overload</p>
                ) : (
                  <p className="text-[10px] text-emerald-500/50 font-black uppercase tracking-widest">Stable</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {showForm && (
        <BudgetForm onClose={() => setShowForm(false)} />
      )}
    </div>
  );
}

function BudgetForm({ onClose }: { onClose: () => void }) {
  const { addBudget, currency } = useApp();
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>(Category.FOOD);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;
    addBudget({
      category,
      limit: parseFloat(amount),
      currency,
      period: 'monthly'
    });
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 p-8 rounded-[2rem] border border-zinc-700 bg-zinc-800/30 shadow-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2 px-1">Classification Hub</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full bg-[#0A0A0A] border border-zinc-700 text-white rounded-2xl px-4 py-3 text-sm font-bold outline-none focus:border-white transition-colors"
            >
              {Object.values(Category).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2 px-1">Fiscal Boundary</label>
            <input 
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-[#0A0A0A] border border-zinc-700 text-white rounded-2xl px-4 py-3 text-sm font-bold outline-none focus:border-white transition-colors placeholder:text-zinc-800"
            />
          </div>
        </div>
        <div className="flex gap-4">
          <button 
            type="submit"
            className="flex-1 py-4 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-zinc-200 transition-all active:scale-[0.98]"
          >
            Establish Goal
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

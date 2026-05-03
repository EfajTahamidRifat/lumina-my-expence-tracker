import React from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORY_ICONS, CATEGORY_COLORS } from '../constants';
import { formatCurrency } from '../lib/utils';
import { Trash2, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ExpenseList() {
  const { expenses, deleteExpense, currency } = useApp();

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-10">
      <div className="flex items-center justify-between mb-10">
        <h3 className="font-black text-2xl text-white italic tracking-tight">Recent Ledger</h3>
        <button className="text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">Export CSV</button>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {expenses.length === 0 ? (
            <div className="py-20 text-center border border-dashed border-zinc-800 rounded-[2rem]">
              <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-8 h-8 text-zinc-500" />
              </div>
              <p className="text-xs font-black uppercase tracking-widest text-zinc-600">Zero transaction activity</p>
            </div>
          ) : (
            expenses.slice(0, 10).map((expense) => {
              const Icon = CATEGORY_ICONS[expense.category];
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  key={expense.id}
                  className="group flex items-center justify-between p-5 rounded-[1.5rem] bg-zinc-800/30 border border-zinc-800/50 hover:bg-zinc-800/80 transition-all hover:scale-[1.01] hover:border-zinc-700"
                >
                  <div className="flex items-center gap-5">
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border border-zinc-700 shadow-lg"
                      style={{ backgroundColor: `${CATEGORY_COLORS[expense.category]}30` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: CATEGORY_COLORS[expense.category] }} />
                    </div>
                    <div>
                      <p className="text-base font-black text-white tracking-tighter">{expense.description}</p>
                      <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-0.5">
                        {expense.category} / {new Date(expense.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <p className="text-lg font-black text-white tabular-nums tracking-tighter">
                      -{formatCurrency(expense.amount, expense.currency)}
                    </p>
                    <button 
                      onClick={() => deleteExpense(expense.id)}
                      className="p-2 text-zinc-600 hover:text-rose-500 transition-all rounded-xl hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

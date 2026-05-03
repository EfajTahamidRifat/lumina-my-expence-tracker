import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Category } from '../types';
import { Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ManualAddExpense() {
  const [isOpen, setIsOpen] = useState(false);
  const { addExpense, currency } = useApp();
  
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    category: Category.FOOD,
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.description) return;
    
    addExpense({
      amount: parseFloat(formData.amount),
      description: formData.description,
      category: formData.category,
      date: new Date(formData.date).toISOString(),
      currency
    });
    
    setFormData({
      amount: '',
      description: '',
      category: Category.FOOD,
      date: new Date().toISOString().split('T')[0]
    });
    setIsOpen(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-10 right-10 w-16 h-16 bg-white text-black rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center hover:scale-110 transition-transform active:scale-95 z-50 border-4 border-zinc-900"
      >
        <Plus className="w-8 h-8 stroke-[3]" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 lg:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#0A0A0A]/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-[3rem] p-12 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="text-4xl font-black text-white italic tracking-tighter">Manual Entry</h3>
                  <p className="text-[10px] uppercase font-black tracking-[0.3em] text-zinc-500 mt-2">Initialize Data Transaction</p>
                </div>
                <button onClick={() => setIsOpen(false)} className="p-3 hover:bg-zinc-800 rounded-full transition-colors">
                  <X className="w-6 h-6 text-zinc-500" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3 px-2">Primary Descriptor</label>
                  <input 
                    type="text"
                    required
                    value={formData.description}
                    onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="e.g. INFRASTRUCTURE COST"
                    className="w-full bg-[#0A0A0A] border border-zinc-800 rounded-2xl px-6 py-5 text-sm font-bold text-white focus:border-white outline-none transition-all placeholder:text-zinc-800 uppercase"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3 px-2">Fiscal Value</label>
                    <input 
                      type="number"
                      required
                      step="0.01"
                      value={formData.amount}
                      onChange={e => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                      placeholder="0.00"
                      className="w-full bg-[#0A0A0A] border border-zinc-800 rounded-2xl px-6 py-5 text-sm font-bold text-white focus:border-white outline-none transition-all placeholder:text-zinc-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3 px-2">Sector</label>
                    <select 
                      value={formData.category}
                      onChange={e => setFormData(prev => ({ ...prev, category: e.target.value as Category }))}
                      className="w-full bg-[#0A0A0A] border border-zinc-800 rounded-2xl px-6 py-5 text-sm font-bold text-white focus:border-white outline-none transition-all"
                    >
                      {Object.values(Category).map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3 px-2">Temporal Marker</label>
                  <input 
                    type="date"
                    value={formData.date}
                    onChange={e => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full bg-[#0A0A0A] border border-zinc-800 rounded-2xl px-6 py-5 text-sm font-bold text-white focus:border-white outline-none transition-all"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-6 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-[0.4em] shadow-2xl hover:bg-zinc-200 transition-all active:scale-95"
                >
                  Commit to Ledger
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

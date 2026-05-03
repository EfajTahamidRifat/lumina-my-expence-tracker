import React, { useState } from 'react';
import { Camera, Loader2, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { scanReceipt } from '../services/geminiService';
import { useApp } from '../context/AppContext';
import { Category } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function ReceiptScanner() {
  const { addExpense, currency } = useApp();
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanning(true);
    setError(null);
    setResult(null);

    try {
      const data = await scanReceipt(file);
      if (data) {
        setResult(data);
      } else {
        setError("AI optical failure. Resolution insufficient.");
      }
    } catch (err) {
      setError("AI core offline. Check transmission.");
    } finally {
      setScanning(false);
    }
  };

  const confirmExpense = () => {
    if (!result) return;
    
    addExpense({
      amount: result.total || 0,
      currency: result.currency || currency,
      category: result.category || Category.OTHER,
      description: result.merchant || 'Scanned Receipt',
      date: result.date || new Date().toISOString(),
      merchant: result.merchant
    });
    
    setResult(null);
  };

  return (
    <div className="bg-zinc-900 rounded-[2.5rem] p-8 border border-zinc-800 h-full flex flex-col justify-between shadow-xl shadow-black/20">
      <div>
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-[1rem] bg-white flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <Camera className="w-6 h-6 text-black" />
          </div>
          <div>
            <h3 className="font-black text-white italic tracking-tight">Vision Scanner</h3>
            <p className="text-[10px] uppercase font-black tracking-widest text-zinc-500">Neural Engine v3.0</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!scanning && !result && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="border-2 border-dashed border-zinc-800 rounded-[2rem] p-10 flex flex-col items-center justify-center text-center group hover:border-zinc-600 transition-all cursor-pointer relative bg-zinc-900/50"
            >
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
              />
              <Upload className="w-10 h-10 text-zinc-700 mb-4 group-hover:text-white transition-colors" />
              <p className="text-xs font-black uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300">Push Payload</p>
              <p className="text-[10px] font-bold text-zinc-700 mt-2">JPG / PNG / WEBP</p>
            </motion.div>
          )}

          {scanning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 flex flex-col items-center justify-center"
            >
              <Loader2 className="w-12 h-12 text-white animate-spin mb-6" />
              <p className="text-xs font-black uppercase tracking-[0.3em] text-white animate-pulse">Processing Data...</p>
              <p className="text-[10px] font-bold text-zinc-600 mt-3 uppercase tracking-widest">Parsing Merchant Metadata</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[2rem] p-6 shadow-2xl"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-400 mb-1">Entity</p>
                  <p className="text-xl font-black text-black tracking-tighter italic">{result.merchant || 'Unidentified'}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-400 mb-1">Value</p>
                  <p className="text-2xl font-black text-black tabular-nums tracking-tighter">{result.currency} {result.total}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 text-[10px] font-black uppercase tracking-widest">
                <div>
                  <p className="text-zinc-400 mb-1">Classification</p>
                  <p className="text-black">{result.category}</p>
                </div>
                <div>
                  <p className="text-zinc-400 mb-1">Timestamp</p>
                  <p className="text-black">{new Date(result.date).toLocaleDateString()}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <div className="mt-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-[1.5rem] flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-rose-500">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}
      </div>

      {result && (
        <button
          onClick={confirmExpense}
          className="mt-8 w-full py-5 bg-black text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 hover:bg-zinc-800 active:scale-95 shadow-xl shadow-black/20"
        >
          <CheckCircle2 className="w-5 h-5" />
          Authorize Entry
        </button>
      )}
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { 
  BarChart3, 
  LayoutDashboard, 
  Wallet, 
  Target, 
  Settings, 
  Bell, 
  Search,
  ChevronRight,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import Dashboard3D from './components/canvas/Dashboard3D';
import ExpenseList from './components/ExpenseList';
import ReceiptScanner from './components/ReceiptScanner';
import BudgetView from './components/BudgetView';
import GoalTracker from './components/GoalTracker';
import ManualAddExpense from './components/ManualAddExpense';
import { formatCurrency } from './lib/utils';
import { motion } from 'motion/react';

function DashboardContent() {
  const { expenses, currency } = useApp();

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-8">
      {/* 3D Visualizer Section */}
      <Dashboard3D expenses={expenses} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-10 relative overflow-hidden group">
              <div className="relative z-10">
                <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold mb-4 block">Primary Liquidity</span>
                <h2 className="text-5xl font-black mb-6 tabular-nums tracking-tighter text-white">{formatCurrency(12450.80, currency)}</h2>
                <div className="flex items-center gap-2 text-emerald-400 font-black text-[10px] uppercase tracking-wider">
                  <TrendingUp className="w-4 h-4" />
                  <span>+12.4% Momentum</span>
                </div>
              </div>
              <div className="absolute right-0 top-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <Wallet className="w-32 h-32 text-white" />
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-10 relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold mb-4 block">Cycle Burn Rate</span>
                <h2 className="text-5xl font-black text-white tabular-nums tracking-tighter">{formatCurrency(totalSpent, currency)}</h2>
              </div>
              <div className="mt-8">
                <div className="flex justify-between text-[10px] uppercase font-black tracking-widest text-zinc-600 mb-2">
                  <span>Usage</span>
                  <span>42% OF THRESHOLD</span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-[42%]" />
                </div>
              </div>
            </div>
          </div>

          <ExpenseList />
        </div>

        <div className="space-y-8">
          <ReceiptScanner />
          <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-black text-sm uppercase tracking-widest text-[#F5F5F5]">Active Nodes</h3>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            </div>
            <div className="space-y-6">
              <div className="relative pl-6 border-l-2 border-zinc-800">
                <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1">Fiscal Target Alpha</p>
                <div className="flex justify-between items-end mb-2 text-white">
                  <span className="text-xl font-black tracking-tighter italic">Loft Acquisition</span>
                  <span className="text-xs font-bold">84%</span>
                </div>
                <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-[84%]" />
                </div>
              </div>
              
              <div className="relative pl-6 border-l-2 border-zinc-800 opacity-60">
                <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1">Fiscal Target Beta</p>
                <div className="flex justify-between items-end mb-2 text-white">
                  <span className="text-xl font-black tracking-tighter italic">Emergency Buffer</span>
                  <span className="text-xs font-bold">62%</span>
                </div>
                <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-[62%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FlagIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <AppProvider>
      <div className="min-h-screen bg-[#0A0A0A] flex font-sans selection:bg-white selection:text-black text-[#F5F5F5]">
        {/* Sidebar */}
        <aside className="w-20 lg:w-72 bg-[#0A0A0A] border-r border-zinc-800 flex flex-col items-center lg:items-stretch h-screen sticky top-0 py-10 lg:px-8">
          <div className="flex flex-col mb-16 px-2">
            <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 mb-2 hidden lg:block">System Unified</span>
            <h1 className="text-4xl font-black tracking-tighter leading-none text-white font-display italic">LUMINA</h1>
          </div>

          <nav className="flex-1 space-y-4">
            <NavItem 
              active={activeTab === 'dashboard'} 
              icon={LayoutDashboard} 
              label="Overview" 
              onClick={() => setActiveTab('dashboard')} 
            />
            <NavItem 
              active={activeTab === 'budgets'} 
              icon={Wallet} 
              label="Treasury" 
              onClick={() => setActiveTab('budgets')} 
            />
            <NavItem 
              active={activeTab === 'goals'} 
              icon={Target} 
              label="Projected" 
              onClick={() => setActiveTab('goals')} 
            />
          </nav>

          <div className="mt-auto space-y-4 pt-8 border-t border-zinc-800">
            <NavItem active={false} icon={Settings} label="Config" />
            <div className="hidden lg:block mt-8 p-6 bg-zinc-900 border border-zinc-800 rounded-[2rem]">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Enterprise Ready</p>
              <p className="text-xs text-zinc-400 mb-4 leading-relaxed font-medium">Connect external banking APIs for real-time synchronization.</p>
              <button className="w-full py-3 bg-white text-black rounded-full text-[10px] font-black uppercase tracking-widest transition-all hover:bg-zinc-200">Connect Now</button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-12 max-w-7xl mx-auto w-full">
          {/* Header */}
          <header className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-5xl font-black text-white tracking-tighter capitalize font-display">
                {activeTab === 'dashboard' ? 'Dashboard' : activeTab}
              </h2>
              <p className="text-xs uppercase tracking-widest text-zinc-500 mt-2 font-bold">Session: Active / Secure Protocol Enabled</p>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-full px-6 py-3 text-zinc-500 focus-within:border-zinc-600 transition-colors">
                <Search className="w-4 h-4" />
                <input type="text" placeholder="Search logs..." className="bg-transparent border-none outline-none text-xs font-bold uppercase tracking-widest text-[#F5F5F5] w-32 xl:w-48 placeholder:text-zinc-700" />
              </div>
              <button className="p-4 bg-zinc-900 border border-zinc-800 rounded-full relative text-zinc-400 hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-4 right-4 w-2 h-2 bg-emerald-500 rounded-full" />
              </button>
              <div className="w-12 h-12 bg-zinc-800 rounded-full overflow-hidden border border-zinc-700 p-0.5">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="rounded-full" />
              </div>
            </div>
          </header>

          {/* Conditional Content */}
          <div className="pb-24">
            {activeTab === 'dashboard' && <DashboardContent />}
            {activeTab === 'budgets' && (
              <div className="space-y-8">
                <BudgetView />
                <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-[2.5rem] flex justify-between items-center overflow-hidden relative">
                  <div className="relative z-10">
                    <h3 className="text-3xl font-black text-white mb-3 italic tracking-tight font-display">Algorithmic Insight</h3>
                    <p className="text-zinc-400 max-w-md font-medium">Our models detected unusual volatility in Transport expenses. Consider adjusting your monthly threshold.</p>
                  </div>
                  <button className="relative z-10 px-8 py-4 bg-white text-black rounded-full font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-zinc-200 transition-transform">Apply Logic</button>
                  <TrendingUp className="absolute -right-12 -bottom-12 w-64 h-64 text-emerald-500/5 rotate-12" />
                </div>
              </div>
            )}
            {activeTab === 'goals' && <GoalTracker />}
            {activeTab === 'reports' && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-16 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-[#0A0A0A] border border-zinc-800 rounded-full flex items-center justify-center mb-8">
                  <BarChart3 className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-black text-white mb-4 tracking-tighter italic font-display">Deep Analytics Output</h3>
                <p className="text-zinc-400 max-w-sm mb-10 font-medium">Historical fiscal modeling and cross-currency predictive engines are reserved for institutional partners.</p>
                <button className="px-10 py-4 bg-white text-black rounded-full font-black text-xs uppercase tracking-widest hover:bg-zinc-200 transition-all">Initialize Pro Protocol</button>
              </div>
            )}
          </div>
        </main>
        
        <ManualAddExpense />
      </div>
    </AppProvider>
  );
}

function NavItem({ active, icon: Icon, label, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`
        w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300
        ${active 
          ? 'bg-zinc-900 text-white border border-zinc-800 shadow-sm shadow-black' 
          : 'text-zinc-500 hover:text-zinc-300'}
      `}
    >
      <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'stroke-[2.5px]' : ''}`} />
      <span className={`hidden lg:block text-xs font-black uppercase tracking-[0.2em] ${active ? '' : ''}`}>
        {label}
      </span>
      {active && <div className="hidden lg:block ml-auto w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]" />}
    </button>
  );
}

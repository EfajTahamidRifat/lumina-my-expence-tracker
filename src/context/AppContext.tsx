import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, Expense, Budget, Goal } from '../types';
import { generateId } from '../lib/utils';

interface AppContextType extends AppState {
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
  addBudget: (budget: Omit<Budget, 'id'>) => void;
  updateGoalProgress: (goalId: string, amount: number) => void;
  addGoal: (goal: Omit<Goal, 'id'>) => void;
  setBaseCurrency: (currency: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('lumina_finance_data');
    if (saved) return JSON.parse(saved);
    return {
      expenses: [],
      budgets: [],
      goals: [],
      currency: 'USD',
    };
  });

  useEffect(() => {
    localStorage.setItem('lumina_finance_data', JSON.stringify(state));
  }, [state]);

  const addExpense = (newExpense: Omit<Expense, 'id'>) => {
    setState(prev => ({
      ...prev,
      expenses: [{ ...newExpense, id: generateId() }, ...prev.expenses]
    }));
  };

  const deleteExpense = (id: string) => {
    setState(prev => ({
      ...prev,
      expenses: prev.expenses.filter(e => e.id !== id)
    }));
  };

  const addBudget = (newBudget: Omit<Budget, 'id'>) => {
    setState(prev => ({
      ...prev,
      budgets: [{ ...newBudget, id: generateId() }, ...prev.budgets]
    }));
  };

  const addGoal = (newGoal: Omit<Goal, 'id'>) => {
    setState(prev => ({
      ...prev,
      goals: [{ ...newGoal, id: generateId() }, ...prev.goals]
    }));
  };

  const updateGoalProgress = (goalId: string, amount: number) => {
    setState(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === goalId ? { ...g, currentAmount: g.currentAmount + amount } : g)
    }));
  };

  const setBaseCurrency = (currency: string) => {
    setState(prev => ({ ...prev, currency }));
  };

  return (
    <AppContext.Provider value={{ 
      ...state, 
      addExpense, 
      deleteExpense, 
      addBudget, 
      updateGoalProgress, 
      addGoal,
      setBaseCurrency 
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

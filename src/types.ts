/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Category {
  FOOD = 'Food & Drinks',
  TRANSPORT = 'Transport',
  SHOPPING = 'Shopping',
  ENTERTAINMENT = 'Entertainment',
  HEALTH = 'Health & Fitness',
  BILLS = 'Bills & Utilities',
  TRAVEL = 'Travel',
  OTHER = 'Other',
}

export interface Expense {
  id: string;
  amount: number;
  currency: string;
  category: Category;
  description: string;
  date: string;
  merchant?: string;
}

export interface Budget {
  id: string;
  category: Category;
  limit: number;
  currency: string;
  period: 'monthly' | 'weekly';
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  currency: string;
  deadline?: string;
  icon?: string;
}

export interface AppState {
  expenses: Expense[];
  budgets: Budget[];
  goals: Goal[];
  currency: string;
}

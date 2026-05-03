import { Category } from './types';
import { 
  Utensils, 
  Bus, 
  ShoppingBag, 
  Gamepad2, 
  HeartPulse, 
  Zap, 
  Plane, 
  MoreHorizontal 
} from 'lucide-react';

export const CATEGORY_ICONS: Record<Category, any> = {
  [Category.FOOD]: Utensils,
  [Category.TRANSPORT]: Bus,
  [Category.SHOPPING]: ShoppingBag,
  [Category.ENTERTAINMENT]: Gamepad2,
  [Category.HEALTH]: HeartPulse,
  [Category.BILLS]: Zap,
  [Category.TRAVEL]: Plane,
  [Category.OTHER]: MoreHorizontal,
};

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.FOOD]: '#FF6B6B',
  [Category.TRANSPORT]: '#4DABF7',
  [Category.SHOPPING]: '#FCC419',
  [Category.ENTERTAINMENT]: '#BE4BDB',
  [Category.HEALTH]: '#51CF66',
  [Category.BILLS]: '#FF922B',
  [Category.TRAVEL]: '#339AF0',
  [Category.OTHER]: '#ADB5BD',
};

export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
];

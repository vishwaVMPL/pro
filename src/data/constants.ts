import type { ExpenseCategory, SplitType } from '../types';

export const APP_NAME = 'SplitSmart';
export const STORAGE_KEY = 'splitsmart_app_data';
export const STORAGE_VERSION = 1;

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Travel',
  'Shopping',
  'Rent',
  'Groceries',
  'Entertainment',
  'Bills',
  'Transportation',
  'Healthcare',
  'Others',
];

export const SPLIT_TYPES: { value: SplitType; label: string; description: string }[] = [
  { value: 'equal', label: 'Equal Split', description: 'Divide total evenly among participants' },
  { value: 'exact', label: 'Exact Amounts', description: 'Specify exact rupee amounts per person' },
  { value: 'percentage', label: 'Percentage', description: 'Distribute by percentage (must total 100%)' },
  { value: 'shares', label: 'Shares', description: 'Weight split by share units' },
];

export const ROUTES = {
  LANDING: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  DASHBOARD: '/dashboard',
  GROUPS: '/groups',
  GROUP_CREATE: '/groups/new',
  GROUP_DETAILS: '/groups/:id',
  EXPENSES: '/expenses',
  EXPENSE_ADD: '/expenses/new',
  EXPENSE_EDIT: '/expenses/:id/edit',
  EXPENSE_DETAILS: '/expenses/:id',
  BALANCES: '/balances',
  SETTLEMENTS: '/settlements',
  BUDGETS: '/budgets',
  ANALYTICS: '/analytics',
  NOTIFICATIONS: '/notifications',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const;

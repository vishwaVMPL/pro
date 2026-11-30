export type ThemeMode = 'light' | 'dark';

export type ExpenseCategory =
  | 'Food'
  | 'Travel'
  | 'Shopping'
  | 'Rent'
  | 'Groceries'
  | 'Entertainment'
  | 'Bills'
  | 'Transportation'
  | 'Healthcare'
  | 'Others';

export type SplitType = 'equal' | 'exact' | 'percentage' | 'shares';

export type SettlementStatus = 'pending' | 'completed' | 'cancelled';

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash?: string; // Demo only - never production security
  avatarUrl?: string;
  phone?: string;
  createdAt: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  createdBy: string;
  members: string[];
  admins: string[];
  createdAt: string;
}

export interface ExpenseSplit {
  userId: string;
  amountPaise: number;
  percentage?: number;
  shares?: number;
}

export interface Expense {
  id: string;
  title: string;
  amountPaise: number;
  category: ExpenseCategory;
  paidBy: string;
  groupId: string;
  date: string;
  description?: string;
  splitType: SplitType;
  splits: ExpenseSplit[];
  receiptImage?: string;
  createdBy: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Settlement {
  id: string;
  groupId: string;
  fromUserId: string;
  toUserId: string;
  amountPaise: number;
  status: SettlementStatus;
  note?: string;
  createdAt: string;
  completedAt?: string;
  cancelledAt?: string;
}

export interface Budget {
  id: string;
  userId: string;
  category: ExpenseCategory;
  month: string; // YYYY-MM
  limitPaise: number;
  createdAt: string;
  updatedAt?: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  type: 'group' | 'expense' | 'settlement' | 'budget';
  title: string;
  message: string;
  read: boolean;
  link?: string;
  createdAt: string;
}

export interface AppSettings {
  theme: ThemeMode;
  currency: 'INR';
  sidebarCollapsed: boolean;
  compactTables: boolean;
  budgetWarningThreshold: number;
}

export interface StorageSchema {
  version: number;
  users: User[];
  currentUserId: string | null;
  groups: Group[];
  expenses: Expense[];
  settlements: Settlement[];
  budgets: Budget[];
  notifications: AppNotification[];
  settings: AppSettings;
}

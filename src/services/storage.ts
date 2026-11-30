import { STORAGE_KEY, STORAGE_VERSION } from '../data/constants';
import type { AppSettings, StorageSchema } from '../types';

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  currency: 'INR',
  sidebarCollapsed: false,
  compactTables: false,
  budgetWarningThreshold: 70,
};

export function createEmptyStorage(): StorageSchema {
  return {
    version: STORAGE_VERSION,
    users: [],
    currentUserId: null,
    groups: [],
    expenses: [],
    settlements: [],
    budgets: [],
    notifications: [],
    settings: { ...DEFAULT_SETTINGS },
  };
}

export function readLocalStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeLocalStorage<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeLocalStorage(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage removal errors in restricted environments
  }
}

export function getAppStorage(): StorageSchema {
  const data = readLocalStorage<StorageSchema | null>(STORAGE_KEY, null);
  if (!data || typeof data !== 'object' || data.version !== STORAGE_VERSION) {
    return createEmptyStorage();
  }
  return {
    ...createEmptyStorage(),
    ...data,
    settings: {
      ...DEFAULT_SETTINGS,
      ...(data.settings ?? {}),
    },
  };
}

export function saveAppStorage(data: StorageSchema): boolean {
  return writeLocalStorage(STORAGE_KEY, data);
}

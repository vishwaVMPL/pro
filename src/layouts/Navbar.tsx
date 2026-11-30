import { Menu, Plus, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button, NotificationDropdown, ThemeToggle } from '../components/common';
import { ROUTES } from '../data/constants';

interface NavbarProps {
  onOpenMobileMenu: () => void;
}

function getRouteLabel(pathname: string): string {
  if (pathname === ROUTES.DASHBOARD) return 'Dashboard';
  if (pathname === ROUTES.GROUPS) return 'Groups';
  if (pathname === ROUTES.GROUP_CREATE) return 'Groups / Create Group';
  if (pathname.startsWith('/groups/')) return 'Groups / Group Details';
  if (pathname === ROUTES.EXPENSES) return 'Expenses';
  if (pathname === ROUTES.EXPENSE_ADD) return 'Expenses / Add Expense';
  if (pathname.endsWith('/edit')) return 'Expenses / Edit Expense';
  if (pathname.startsWith('/expenses/')) return 'Expenses / Expense Details';
  if (pathname === ROUTES.BALANCES) return 'Balances';
  if (pathname === ROUTES.SETTLEMENTS) return 'Settlements';
  if (pathname === ROUTES.BUDGETS) return 'Budgets';
  if (pathname === ROUTES.ANALYTICS) return 'Analytics';
  if (pathname === ROUTES.NOTIFICATIONS) return 'Notifications';
  if (pathname === ROUTES.PROFILE) return 'Profile';
  if (pathname === ROUTES.SETTINGS) return 'Settings';
  return 'Workspace';
}

export function Navbar({ onOpenMobileMenu }: NavbarProps) {
  const { pathname } = useLocation();
  const routeLabel = getRouteLabel(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6 dark:border-slate-800 dark:bg-slate-900/95">
      {/* Left: Mobile drawer trigger + contextual breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="hidden sm:inline text-slate-400 dark:text-slate-500">SplitSmart</span>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">/</span>
          <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
            {routeLabel}
          </span>
        </div>
      </div>

      {/* Right: Utility Controls & Primary Action */}
      <div className="flex items-center gap-2.5 shrink-0">
        <ThemeToggle />
        <NotificationDropdown />
        <Link to={ROUTES.EXPENSE_ADD}>
          <Button size="sm" icon={<Plus className="h-4 w-4" />}>
            <span className="hidden sm:inline">Add Expense</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </Link>
        <Link
          to={ROUTES.PROFILE}
          aria-label="User profile"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <User className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}

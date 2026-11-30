import {
  ArrowLeftRight,
  BarChart3,
  Bell,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  PiggyBank,
  Receipt,
  Scale,
  Settings,
  User,
  Users,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import logoSvg from '../assets/logo.svg';
import { APP_NAME, ROUTES } from '../data/constants';
import { cn } from '../utils/cn';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

const primaryNav: NavItem[] = [
  { label: 'Dashboard', to: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: 'Groups', to: ROUTES.GROUPS, icon: Users },
  { label: 'Expenses', to: ROUTES.EXPENSES, icon: Receipt },
  { label: 'Balances', to: ROUTES.BALANCES, icon: Scale },
  { label: 'Settlements', to: ROUTES.SETTLEMENTS, icon: ArrowLeftRight },
  { label: 'Budgets', to: ROUTES.BUDGETS, icon: PiggyBank },
  { label: 'Analytics', to: ROUTES.ANALYTICS, icon: BarChart3 },
];

const accountNav: NavItem[] = [
  { label: 'Notifications', to: ROUTES.NOTIFICATIONS, icon: Bell },
  { label: 'Profile', to: ROUTES.PROFILE, icon: User },
  { label: 'Settings', to: ROUTES.SETTINGS, icon: Settings },
];

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const renderNavLink = (item: NavItem) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.to}
        to={item.to}
        onClick={onCloseMobile}
        title={collapsed ? item.label : undefined}
        className={({ isActive }) =>
          cn(
            'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0',
            collapsed && 'lg:justify-center lg:px-2',
            isActive
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white'
          )
        }
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span className={cn(collapsed && 'lg:hidden')}>{item.label}</span>
      </NavLink>
    );
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[1px] lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Primary navigation"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 transition-all duration-200 lg:static lg:translate-x-0',
          collapsed ? 'lg:w-[72px]' : 'lg:w-64',
          mobileOpen ? 'w-64 translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand Header */}
        <div
          className={cn(
            'flex h-16 items-center border-b border-slate-200 dark:border-slate-800 px-4',
            collapsed ? 'lg:justify-center' : 'justify-between'
          )}
        >
          <Link
            to={ROUTES.LANDING}
            onClick={onCloseMobile}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <img src={logoSvg} alt="" className="h-7 w-7 shrink-0" />
            <span
              className={cn(
                'font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white',
                collapsed && 'lg:hidden'
              )}
            >
              {APP_NAME}
            </span>
          </Link>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          <div className="space-y-1">
            {!collapsed && (
              <p className="px-3 pb-1 text-xs font-medium text-slate-400 dark:text-slate-500">
                Workspace
              </p>
            )}
            {primaryNav.map(renderNavLink)}
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
            {!collapsed && (
              <p className="px-3 pb-1 text-xs font-medium text-slate-400 dark:text-slate-500">
                Account
              </p>
            )}
            {accountNav.map(renderNavLink)}
          </div>
        </div>

        {/* Desktop Collapse Toggle */}
        <div className="hidden lg:flex border-t border-slate-200 dark:border-slate-800 p-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={cn(
              'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-colors cursor-pointer',
              collapsed && 'justify-center px-2'
            )}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Collapse Sidebar</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}

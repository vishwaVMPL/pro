import { Link, Outlet } from 'react-router-dom';
import { Button, ThemeToggle } from '../components/common';
import { APP_NAME, ROUTES } from '../data/constants';

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Wordmark */}
          <Link
            to={ROUTES.LANDING}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            {APP_NAME}
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Public navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <Link
              to={ROUTES.DASHBOARD}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Dashboard
            </Link>
            <Link
              to={ROUTES.LOGIN}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Sign In
            </Link>
            <Link
              to={ROUTES.REGISTER}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Register
            </Link>
            <Link
              to={ROUTES.ANALYTICS}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Analytics
            </Link>
          </nav>

          {/* Zone 3: Primary action + theme toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle />
            <Link to={ROUTES.DASHBOARD}>
              <Button size="sm">Open Workspace</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}

import { ArrowRight, BarChart3, Scale, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card, CardContent } from '../components/common';
import { ROUTES } from '../data/constants';

const coreModules = [
  {
    title: 'Shared Group Ledgers',
    description: 'Organize roommates, trips, and dining groups with member-level expense tracking.',
    icon: Users,
  },
  {
    title: 'Paise-Accurate Debt Simplification',
    description: 'Minimize group transfers using integer arithmetic so every balance reconciles to zero.',
    icon: Scale,
  },
  {
    title: 'Monthly Budget Analytics',
    description: 'Track personal share spending against category limits with interactive Recharts views.',
    icon: BarChart3,
  },
  {
    title: 'Frontend LocalStorage Persistence',
    description: 'All data stays in browser LocalStorage with zero backend dependencies.',
    icon: ShieldCheck,
  },
];

export function LandingPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
          Frontend Expense & Budget Platform
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white text-balance">
          Split group expenses cleanly and track personal monthly budgets.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
          SplitSmart combines multi-way expense splitting, deterministic debt simplification,
          manual settlement tracking, and personal category budgeting inside a single frontend
          workspace.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link to={ROUTES.DASHBOARD}>
            <Button size="lg" icon={<ArrowRight className="h-4 w-4" />}>
              Open Workspace
            </Button>
          </Link>
          <Link to={ROUTES.LOGIN}>
            <Button variant="outline" size="lg">
              Demo Sign In
            </Button>
          </Link>
          <Link to={ROUTES.REGISTER}>
            <Button variant="ghost" size="lg">
              Create Demo Account
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {coreModules.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardContent className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

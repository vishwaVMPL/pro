import { ArrowDownLeft, ArrowUpRight, Plus, Receipt, Users, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { BudgetProgressBar } from '../components/budgets/BudgetProgressBar';
import { Button, Card, CardContent, CardHeader, EmptyState, PageHeader } from '../components/common';
import { StatCard } from '../components/dashboard/StatCard';
import { ROUTES } from '../data/constants';
import { formatPaiseToINR } from '../utils/formatCurrency';

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Financial Overview"
        description="Phase 1 workspace shell verified. Dynamic LocalStorage records and charts will populate in subsequent phases."
        action={
          <>
            <Link to={ROUTES.GROUP_CREATE}>
              <Button variant="outline" size="sm">
                Create Group
              </Button>
            </Link>
            <Link to={ROUTES.EXPENSE_ADD}>
              <Button size="sm" icon={<Plus className="h-4 w-4" />}>
                Add Expense
              </Button>
            </Link>
          </>
        }
      />

      {/* 5 Summary Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          label="Total Group Expenses"
          value={formatPaiseToINR(0)}
          helperText="Across active groups"
          icon={<Receipt className="h-4 w-4" />}
        />
        <StatCard
          label="You Owe"
          value={formatPaiseToINR(0)}
          helperText="Pending outgoing balances"
          tone="negative"
          icon={<ArrowUpRight className="h-4 w-4" />}
        />
        <StatCard
          label="You Are Owed"
          value={formatPaiseToINR(0)}
          helperText="Pending incoming balances"
          tone="positive"
          icon={<ArrowDownLeft className="h-4 w-4" />}
        />
        <StatCard
          label="Monthly Spending"
          value={formatPaiseToINR(0)}
          helperText="Personal expense share"
          icon={<Wallet className="h-4 w-4" />}
        />
        <StatCard
          label="Total Groups"
          value="0"
          helperText="Active shared groups"
          icon={<Users className="h-4 w-4" />}
        />
      </div>

      {/* Base Dashboard Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent Group Activity"
            subtitle="Expenses and settlements recorded in LocalStorage"
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  toast.success('Toast notifications and theme persistence are active.')
                }
              >
                Test Notification
              </Button>
            }
          />
          <CardContent>
            <EmptyState
              title="Workspace shell ready"
              description="Phase 1 base layout, routing, Tailwind theme tokens, and reusable UI primitives are wired. Group seeding and expense CRUD arrive in Phases 4–6."
              action={
                <Link to={ROUTES.EXPENSE_ADD}>
                  <Button size="sm">Go to Add Expense</Button>
                </Link>
              }
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Budget Component Preview"
            subtitle="Reusable progress threshold component"
          />
          <CardContent className="space-y-5">
            <BudgetProgressBar category="Food & Dining" spentPaise={0} limitPaise={500000} />
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
              <Link to={ROUTES.BUDGETS}>
                <Button variant="outline" size="sm">
                  Manage Budgets
                </Button>
              </Link>
              <Link to={ROUTES.ANALYTICS}>
                <Button variant="ghost" size="sm">
                  View Analytics
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

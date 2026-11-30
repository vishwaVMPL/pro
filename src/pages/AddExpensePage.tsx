import { Receipt } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function AddExpensePage() {
  return (
    <ModuleRouteView
      title="Add Expense"
      description="Record a shared expense using Equal, Exact, Percentage, or Shares split modes."
      icon={<Receipt className="h-6 w-6" />}
      emptyTitle="Add Expense form scheduled for Phase 6"
      emptyDescription="Validated split calculation forms (Equal, Exact, Percentage, Shares) will be built in Phase 6."
      secondaryActionLabel="All Expenses"
      secondaryActionTo={ROUTES.EXPENSES}
    />
  );
}

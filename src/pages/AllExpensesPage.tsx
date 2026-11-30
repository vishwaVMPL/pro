import { Receipt } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function AllExpensesPage() {
  return (
    <ModuleRouteView
      title="All Expenses"
      description="Search, filter, sort, and audit every shared expense."
      icon={<Receipt className="h-6 w-6" />}
      emptyTitle="Expense Management scheduled for Phase 6"
      emptyDescription="Full expense CRUD, category/date filters, and split breakdowns will be built in Phase 6."
      secondaryActionLabel="Add Expense"
      secondaryActionTo={ROUTES.EXPENSE_ADD}
    />
  );
}

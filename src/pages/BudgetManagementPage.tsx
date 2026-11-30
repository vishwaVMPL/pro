import { PiggyBank } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function BudgetManagementPage() {
  return (
    <ModuleRouteView
      title="Monthly Budgets"
      description="Set category limits and monitor personal share utilization."
      icon={<PiggyBank className="h-6 w-6" />}
      emptyTitle="Personal Budget Management scheduled for Phase 9"
      emptyDescription="Create, edit, and delete category budgets with Normal, Warning, Critical, and Exceeded thresholds in Phase 9."
      secondaryActionLabel="View Analytics"
      secondaryActionTo={ROUTES.ANALYTICS}
    />
  );
}

import { Scale } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function BalancesPage() {
  return (
    <ModuleRouteView
      title="Balances & Simplified Debts"
      description="Integer-paise net balance calculation and greedy debt simplification."
      icon={<Scale className="h-6 w-6" />}
      emptyTitle="Debt Simplification engine scheduled for Phase 7"
      emptyDescription="Exact paise net balances and minimal transfer suggestions will be implemented in Phase 7."
      secondaryActionLabel="Settlements"
      secondaryActionTo={ROUTES.SETTLEMENTS}
    />
  );
}

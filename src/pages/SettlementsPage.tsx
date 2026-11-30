import { ArrowLeftRight } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function SettlementsPage() {
  return (
    <ModuleRouteView
      title="Settlements"
      description="Record manual payment confirmations and manage settlement history."
      icon={<ArrowLeftRight className="h-6 w-6" />}
      emptyTitle="Settlement Tracker scheduled for Phase 8"
      emptyDescription="Pending, completed, and cancelled settlement workflows with confirmation dialogs arrive in Phase 8."
      secondaryActionLabel="View Balances"
      secondaryActionTo={ROUTES.BALANCES}
    />
  );
}

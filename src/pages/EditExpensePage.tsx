import { Receipt } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function EditExpensePage() {
  const { id } = useParams<{ id: string }>();

  return (
    <ModuleRouteView
      title={`Edit Expense${id ? ` (${id})` : ''}`}
      description="Update expense amount, participants, or split configuration."
      icon={<Receipt className="h-6 w-6" />}
      emptyTitle="Edit Expense form scheduled for Phase 6"
      emptyDescription="Editing stored expenses and recalculating balances will be implemented in Phase 6."
      secondaryActionLabel="All Expenses"
      secondaryActionTo={ROUTES.EXPENSES}
    />
  );
}

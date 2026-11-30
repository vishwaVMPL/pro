import { Receipt } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function ExpenseDetailsPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <ModuleRouteView
      title={`Expense Details${id ? ` (${id})` : ''}`}
      description="View participant share distribution, payer details, and receipt metadata."
      icon={<Receipt className="h-6 w-6" />}
      emptyTitle="Expense Details view scheduled for Phase 6"
      emptyDescription="Detailed split inspection and delete confirmation will be implemented in Phase 6."
      secondaryActionLabel="All Expenses"
      secondaryActionTo={ROUTES.EXPENSES}
    />
  );
}

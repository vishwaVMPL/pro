import { Users } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function GroupDetailsPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <ModuleRouteView
      title={`Group Details${id ? ` (${id})` : ''}`}
      description="Inspect group members, historical expenses, and member balances."
      icon={<Users className="h-6 w-6" />}
      emptyTitle="Group Details view scheduled for Phase 5"
      emptyDescription="Detailed member balances, expense history, and settlement views will be implemented in Phase 5."
      secondaryActionLabel="All Groups"
      secondaryActionTo={ROUTES.GROUPS}
    />
  );
}

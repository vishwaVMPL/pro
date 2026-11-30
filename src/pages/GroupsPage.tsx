import { Users } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function GroupsPage() {
  return (
    <ModuleRouteView
      title="Groups"
      description="Manage shared expense groups, members, and group-level balances."
      icon={<Users className="h-6 w-6" />}
      emptyTitle="Group Management scheduled for Phase 5"
      emptyDescription="Create, search, filter, and inspect shared groups once Phase 5 is implemented."
      secondaryActionLabel="Create Group"
      secondaryActionTo={ROUTES.GROUP_CREATE}
    />
  );
}

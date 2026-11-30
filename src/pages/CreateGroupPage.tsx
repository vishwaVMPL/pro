import { Users } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function CreateGroupPage() {
  return (
    <ModuleRouteView
      title="Create Group"
      description="Set up a new shared expense group and invite members."
      icon={<Users className="h-6 w-6" />}
      emptyTitle="Create Group form scheduled for Phase 5"
      emptyDescription="Group creation with duplicate-member prevention will be implemented in Phase 5."
      secondaryActionLabel="All Groups"
      secondaryActionTo={ROUTES.GROUPS}
    />
  );
}

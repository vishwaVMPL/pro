import { User } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function UserProfilePage() {
  return (
    <ModuleRouteView
      title="User Profile"
      description="Manage your demonstration account profile and credentials."
      icon={<User className="h-6 w-6" />}
      emptyTitle="Profile management scheduled for Phase 3"
      emptyDescription="Edit profile details and change demo password in Phase 3 alongside LocalStorage authentication."
      secondaryActionLabel="Settings"
      secondaryActionTo={ROUTES.SETTINGS}
    />
  );
}

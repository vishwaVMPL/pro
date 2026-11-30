import { UserPlus } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function RegisterPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <ModuleRouteView
        title="Create Demo Account"
        description="Register a frontend demonstration profile stored in browser LocalStorage."
        icon={<UserPlus className="h-6 w-6" />}
        emptyTitle="Registration flow scheduled for Phase 3"
        emptyDescription="User registration and profile initialization will be added in Phase 3."
        primaryActionLabel="Open Dashboard Shell"
        primaryActionTo={ROUTES.DASHBOARD}
        secondaryActionLabel="Sign In"
        secondaryActionTo={ROUTES.LOGIN}
      />
    </div>
  );
}

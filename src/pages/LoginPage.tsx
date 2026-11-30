import { Lock } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function LoginPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <ModuleRouteView
        title="Sign In"
        description="Frontend demonstration authentication (LocalStorage session)."
        icon={<Lock className="h-6 w-6" />}
        emptyTitle="Authentication flow scheduled for Phase 3"
        emptyDescription="Demo login, registration, and persistent LocalStorage sessions will be implemented in Phase 3."
        primaryActionLabel="Open Dashboard Shell"
        primaryActionTo={ROUTES.DASHBOARD}
        secondaryActionLabel="Create Account"
        secondaryActionTo={ROUTES.REGISTER}
      />
    </div>
  );
}

import { KeyRound } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function ForgotPasswordPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <ModuleRouteView
        title="Reset Demo Password"
        description="Frontend demonstration password recovery flow."
        icon={<KeyRound className="h-6 w-6" />}
        emptyTitle="Password recovery scheduled for Phase 3"
        emptyDescription="Demo password reset flow will be added alongside authentication in Phase 3."
        primaryActionLabel="Back to Sign In"
        primaryActionTo={ROUTES.LOGIN}
      />
    </div>
  );
}

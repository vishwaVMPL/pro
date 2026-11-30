import { BarChart3 } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';
import { ROUTES } from '../data/constants';

export function AnalyticsPage() {
  return (
    <ModuleRouteView
      title="Spending Analytics"
      description="Interactive monthly, category, group, daily, and budget-vs-actual charts."
      icon={<BarChart3 className="h-6 w-6" />}
      emptyTitle="Recharts Analytics Module scheduled for Phase 10"
      emptyDescription="Dynamic Recharts line, donut, bar, and area charts computed from LocalStorage records arrive in Phase 10."
      secondaryActionLabel="Monthly Budgets"
      secondaryActionTo={ROUTES.BUDGETS}
    />
  );
}

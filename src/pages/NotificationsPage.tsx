import { Bell } from 'lucide-react';
import { ModuleRouteView } from '../components/common/ModuleRouteView';

export function NotificationsPage() {
  return (
    <ModuleRouteView
      title="Notifications"
      description="Track group invitations, new expenses, settlements, and budget alerts."
      icon={<Bell className="h-6 w-6" />}
      emptyTitle="Notification System scheduled for Phase 11"
      emptyDescription="Real-time frontend notification generation, read/unread state, and management arrive in Phase 11."
    />
  );
}

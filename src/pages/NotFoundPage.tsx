import { FileQuestion } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, EmptyState } from '../components/common';
import { ROUTES } from '../data/constants';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg py-20 px-4">
      <EmptyState
        icon={<FileQuestion className="h-6 w-6" />}
        title="404 — Page Not Found"
        description="The route you requested does not exist in SplitSmart. Return to the dashboard or landing page."
        action={
          <div className="flex items-center gap-3">
            <Link to={ROUTES.DASHBOARD}>
              <Button size="sm">Open Dashboard</Button>
            </Link>
            <Link to={ROUTES.LANDING}>
              <Button variant="outline" size="sm">
                Landing Page
              </Button>
            </Link>
          </div>
        }
      />
    </div>
  );
}

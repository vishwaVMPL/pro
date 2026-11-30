import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import { Card, CardContent } from './Card';
import { EmptyState } from './EmptyState';
import { PageHeader } from './PageHeader';
import { ROUTES } from '../../data/constants';

interface ModuleRouteViewProps {
  title: string;
  description: string;
  emptyTitle: string;
  emptyDescription: string;
  icon?: ReactNode;
  primaryActionLabel?: string;
  primaryActionTo?: string;
  secondaryActionLabel?: string;
  secondaryActionTo?: string;
}

export function ModuleRouteView({
  title,
  description,
  emptyTitle,
  emptyDescription,
  icon,
  primaryActionLabel = 'Return to Dashboard',
  primaryActionTo = ROUTES.DASHBOARD,
  secondaryActionLabel,
  secondaryActionTo,
}: ModuleRouteViewProps) {
  return (
    <div>
      <PageHeader
        title={title}
        description={description}
        action={
          secondaryActionLabel && secondaryActionTo ? (
            <Link to={secondaryActionTo}>
              <Button variant="outline" size="sm">
                {secondaryActionLabel}
              </Button>
            </Link>
          ) : undefined
        }
      />

      <Card>
        <CardContent>
          <EmptyState
            icon={icon}
            title={emptyTitle}
            description={emptyDescription}
            action={
              <Link to={primaryActionTo}>
                <Button size="sm">{primaryActionLabel}</Button>
              </Link>
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}

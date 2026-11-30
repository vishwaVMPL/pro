import { Card, CardContent, CardHeader, PageHeader, ThemeToggle } from '../components/common';
import { useTheme } from '../context/ThemeContext';

export function SettingsPage() {
  const { theme } = useTheme();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Configure appearance preferences and LocalStorage application controls."
      />

      <Card>
        <CardHeader
          title="Appearance"
          subtitle="Theme preference persists across browser refreshes via LocalStorage"
        />
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
              Color Theme
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Active theme: {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </p>
          </div>
          <ThemeToggle showLabel />
        </CardContent>
      </Card>
    </div>
  );
}

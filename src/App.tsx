import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { ROUTES } from './data/constants';
import { AppLayout } from './layouts/AppLayout';
import { PublicLayout } from './layouts/PublicLayout';
import { AddExpensePage } from './pages/AddExpensePage';
import { AllExpensesPage } from './pages/AllExpensesPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { BalancesPage } from './pages/BalancesPage';
import { BudgetManagementPage } from './pages/BudgetManagementPage';
import { CreateGroupPage } from './pages/CreateGroupPage';
import { DashboardPage } from './pages/DashboardPage';
import { EditExpensePage } from './pages/EditExpensePage';
import { ExpenseDetailsPage } from './pages/ExpenseDetailsPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { GroupDetailsPage } from './pages/GroupDetailsPage';
import { GroupsPage } from './pages/GroupsPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { RegisterPage } from './pages/RegisterPage';
import { SettingsPage } from './pages/SettingsPage';
import { SettlementsPage } from './pages/SettlementsPage';
import { UserProfilePage } from './pages/UserProfilePage';

function AppRoutes() {
  const { theme } = useTheme();

  return (
    <>
      <Routes>
        {/* Public & Authentication Routes */}
        <Route element={<PublicLayout />}>
          <Route path={ROUTES.LANDING} element={<LandingPage />} />
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
          <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
        </Route>

        {/* Workspace Application Routes */}
        <Route element={<AppLayout />}>
          <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
          <Route path={ROUTES.GROUPS} element={<GroupsPage />} />
          <Route path={ROUTES.GROUP_CREATE} element={<CreateGroupPage />} />
          <Route path={ROUTES.GROUP_DETAILS} element={<GroupDetailsPage />} />
          <Route path={ROUTES.EXPENSES} element={<AllExpensesPage />} />
          <Route path={ROUTES.EXPENSE_ADD} element={<AddExpensePage />} />
          <Route path={ROUTES.EXPENSE_EDIT} element={<EditExpensePage />} />
          <Route path={ROUTES.EXPENSE_DETAILS} element={<ExpenseDetailsPage />} />
          <Route path={ROUTES.BALANCES} element={<BalancesPage />} />
          <Route path={ROUTES.SETTLEMENTS} element={<SettlementsPage />} />
          <Route path={ROUTES.BUDGETS} element={<BudgetManagementPage />} />
          <Route path={ROUTES.ANALYTICS} element={<AnalyticsPage />} />
          <Route path={ROUTES.NOTIFICATIONS} element={<NotificationsPage />} />
          <Route path={ROUTES.PROFILE} element={<UserProfilePage />} />
          <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
        </Route>

        {/* Fallback 404 Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme={theme}
      />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}

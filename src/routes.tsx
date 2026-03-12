import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import PredictionsPage from './pages/PredictionsPage';
import InsightsPage from './pages/InsightsPage';
import GamificationPage from './pages/GamificationPage';
import GojoPage from './pages/GojoPage';
import SettingsPage from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Dashboard',
    path: '/',
    element: <DashboardPage />,
  },
  {
    name: 'Transactions',
    path: '/transactions',
    element: <TransactionsPage />,
  },
  {
    name: 'Predictions',
    path: '/predictions',
    element: <PredictionsPage />,
  },
  {
    name: 'Insights',
    path: '/insights',
    element: <InsightsPage />,
  },
  {
    name: 'Rewards',
    path: '/rewards',
    element: <GamificationPage />,
  },
  {
    name: 'Gojo Factor',
    path: '/gojo',
    element: <GojoPage />,
  },
  {
    name: 'Settings',
    path: '/settings',
    element: <SettingsPage />,
  },
  {
    name: 'Login',
    path: '/login',
    element: <LoginPage />,
    visible: false,
  },
];

export default routes;

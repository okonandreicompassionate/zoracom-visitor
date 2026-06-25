import React from 'react';
import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import CheckInPage from './pages/CheckInPage';
import ReturningVisitorPage from './pages/ReturningVisitorPage';
import NewVisitorPage from './pages/NewVisitorPage';
import SuccessPage from './pages/SuccessPage';
import DashboardPage from './pages/DashboardPage';
import { CheckInProvider } from './context/CheckInContext';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/check-in" replace />,
  },
  {
    path: '/check-in',
    element: (
      <CheckInProvider>
        <Outlet />
      </CheckInProvider>
    ),
    children: [
      {
        path: '',
        element: <CheckInPage />,
      },
      {
        path: 'returning',
        element: <ReturningVisitorPage />,
      },
      {
        path: 'new',
        element: <NewVisitorPage />,
      },
    ],
  },
  {
    path: '/success',
    element: <SuccessPage />,
  },
  {
    path: '/dashboard',
    element: <DashboardPage />,
  },
]);

export default router;

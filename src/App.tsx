import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import CheckInPage from './pages/CheckInPage';
import ReturningVisitorPage from './pages/ReturningVisitorPage';
import NewVisitorPage from './pages/NewVisitorPage';
import SuccessPage from './pages/SuccessPage';
import DashboardPage from './pages/DashboardPage';
import { CheckInProvider } from './context/CheckInContext';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/check-in" replace />} />
        <Route
          path="/check-in"
          element={
            <CheckInProvider>
              <Outlet />
            </CheckInProvider>
          }
        >
          <Route index element={<CheckInPage />} />
          <Route path="returning" element={<ReturningVisitorPage />} />
          <Route path="new" element={<NewVisitorPage />} />
        </Route>
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
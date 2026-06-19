import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/store';
import type { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
  requireRegistration?: boolean;
}

const ProtectedRoute = ({ children, requireRegistration = false }: ProtectedRouteProps) => {
  const { user, authLoading, isNewUser } = useSelector(
  (state: RootState) => state.auth
);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If the route requires registration (e.g. Home page) and the user is new, redirect to register
  if (requireRegistration && isNewUser) {
    return <Navigate to="/register" replace />;
  }

  // If the route is the register page (!requireRegistration) and the user is NOT new, redirect to home
  if (!requireRegistration && !isNewUser) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;

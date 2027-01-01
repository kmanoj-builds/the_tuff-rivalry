import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetMeQuery } from "../../features/auth/authApi";

export function ProtectedRoute({ allowedRoles }) {
  const location = useLocation();
  const { user, isAuthenticated, isInitialized } = useSelector(
    (state) => state.auth
  );

  const { isLoading } = useGetMeQuery(undefined, {
    skip: isInitialized,
  });

  if (!isInitialized || isLoading) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-ink-muted">
          <span className="h-4 w-4 rounded-full border-2 border-team-a border-t-transparent animate-spin" />
          <span>Checking session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

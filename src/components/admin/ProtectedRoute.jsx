import { Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F5F2] text-[#1A1A1A]">
        <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.16em] text-[#646863]">
          <Loader2 className="h-4 w-4 animate-spin text-[#F5A623]" />
          Verifying Session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return children;
}

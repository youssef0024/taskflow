import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';

interface Props {
  children?: React.ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
  const { state } = useAuth();
  const location = useLocation();

  // Si l'utilisateur n'est pas connecté
  if (!state.user) {
    // On redirige vers /login. 
    // On passe location.pathname pour savoir d'où l'on vient.
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // LOGIQUE DE FUSION :
  // 1. Si on a passé des {children}, on les affiche (Mode Wrapper)
  // 2. Sinon, on affiche <Outlet /> (Mode Routes Imbriquées pour App.tsx)
  return children ? <>{children}</> : <Outlet />;
}
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './features/auth/AuthContext';
import Login from './features/auth/Login';
import Dashboard from './pages/Dashboard';
import ProjectDetail from './pages/ProjectDetail';
import ProtectedRoute from './components/ProtectedRoute';
import Tooltip from './components/Tooltip';

export default function App() {
  const { state: authState } = useAuth();

  return (
    <>
      <Routes>
        {/* Redirection initiale : si connecté -> dashboard, sinon -> login */}
        <Route 
          path="/" 
          element={<Navigate to={authState.user ? "/dashboard" : "/login"} replace />} 
        />

        {/* Route publique */}
        <Route path="/login" element={<Login />} />

        {/* Routes protégées */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
        </Route>

        {/* Catch-all redirection */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Le Tooltip est placé ici pour être au-dessus de toutes les pages */}
      <Tooltip />
    </>
  );
}
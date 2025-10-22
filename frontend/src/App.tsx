import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/global/useAuth';
import { LoginForm } from './components/forms/LoginForm';
import { AdminLayout } from './components/layout/AdminLayout';
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminEnderecos } from './pages/admin/Enderecos';
import { AdminContratos } from './pages/admin/Contratos';
import { AdminCorrespondencias } from './pages/admin/Correspondencias';
import { AdminClientes } from './pages/admin/Clientes';
import { AdminFinanceiro } from './pages/admin/Financeiro';
import { ClienteDashboard } from './pages/cliente/Dashboard';
import { TestePDF } from './pages/TestePDF';
import { useState } from 'react';

function App() {
  const { user, loading, login, logout, isAuthenticated, isAdmin } = useAuth();
  const [loginLoading, setLoginLoading] = useState(false);

  const handleLogin = async (data: { email: string; senha: string }) => {
    try {
      setLoginLoading(true);
      await login(data.email, data.senha);
    } catch (error) {
      console.error('Erro no login:', error);
    } finally {
      setLoginLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  }

  if (!isAuthenticated) {
    return <LoginForm onSubmit={handleLogin} loading={loginLoading} />;
  }

  return (
    <Router>
      <Routes>
        {isAdmin ? (
          <>
            <Route path="/" element={<Navigate to="/admin" />} />
            <Route path="/admin" element={
              <AdminLayout user={user!} onLogout={logout}>
                <AdminDashboard />
              </AdminLayout>
            } />
            <Route path="/admin/enderecos" element={
              <AdminLayout user={user!} onLogout={logout}>
                <AdminEnderecos />
              </AdminLayout>
            } />
            <Route path="/admin/contratos" element={
              <AdminLayout user={user!} onLogout={logout}>
                <AdminContratos />
              </AdminLayout>
            } />
            <Route path="/admin/correspondencias" element={
              <AdminLayout user={user!} onLogout={logout}>
                <AdminCorrespondencias />
              </AdminLayout>
            } />
            <Route path="/admin/clientes" element={
              <AdminLayout user={user!} onLogout={logout}>
                <AdminClientes />
              </AdminLayout>
            } />
            <Route path="/admin/financeiro" element={
              <AdminLayout user={user!} onLogout={logout}>
                <AdminFinanceiro />
              </AdminLayout>
            } />
            <Route path="/teste-pdf" element={
              <AdminLayout user={user!} onLogout={logout}>
                <TestePDF />
              </AdminLayout>
            } />
          </>
        ) : (
          <Route path="/" element={<ClienteDashboard />} />
        )}
      </Routes>
    </Router>
  );
}

export default App;
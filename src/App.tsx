import { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import VaultPage from './pages/VaultPage';
import AddCredentialPage from './pages/AddCredentialPage';
import DIDProfilePage from './pages/DIDProfilePage';

export type PageType = 'landing' | 'login' | 'dashboard' | 'vault' | 'add-credential' | 'did-profile';

interface User {
  id: string;
  email: string;
  did: string;
  name: string;
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');
  const [user, setUser] = useState<User | null>(null);
  // removed unused isLoading state

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentPage('dashboard');
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setCurrentPage('landing');
  };

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {currentPage === 'landing' && (
        <LandingPage onNavigate={handleNavigate} />
      )}

      {currentPage === 'login' && (
        <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />
      )}

      {currentPage === 'dashboard' && user && (
        <Dashboard user={user} onNavigate={handleNavigate} onLogout={handleLogout} />
      )}

      {currentPage === 'vault' && user && (
        <VaultPage user={user} onNavigate={handleNavigate} onLogout={handleLogout} />
      )}

      {currentPage === 'add-credential' && user && (
        <AddCredentialPage user={user} onNavigate={handleNavigate} onLogout={handleLogout} />
      )}

      {currentPage === 'did-profile' && user && (
        <DIDProfilePage user={user} onNavigate={handleNavigate} onLogout={handleLogout} />
      )}

      {/* Share page removed */}
    </div>
  );
}

export default App;

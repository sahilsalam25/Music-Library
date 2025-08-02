import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';

import Header from './components/Header';
import MusicLibrary from './components/MusicLibrary';
import LoginForm from './components/LoginFrom';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginForm/>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <MusicLibrary />
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

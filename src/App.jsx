import React, { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import TitleBar from './components/TitleBar';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-transparent overflow-hidden rounded-lg shadow-2xl border border-gray-700/50">
      <TitleBar />
      <div className="flex-1 relative overflow-hidden bg-fedai-dark">
        {isLoggedIn ? (
          <Dashboard />
        ) : (
          <LoginScreen onLogin={handleLogin} />
        )}
      </div>
    </div>
  );
}

export default App;

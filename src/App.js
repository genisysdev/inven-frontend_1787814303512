import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Home from './components/Home';
import AuthService from './services/AuthService';
import './App.css'; // Assuming you'll add some basic styling

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate(); // This hook can only be used inside a Router context

  useEffect(() => {
    // Check if a token exists in localStorage on app load
    const user = AuthService.getCurrentUser();
    if (user) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = async (username, password) => {
    try {
      await AuthService.login(username, password);
      setIsAuthenticated(true);
      navigate('/'); // Redirect to home on successful login
    } catch (error) {
      console.error('Login failed:', error);
      // Optionally, set an error message state to display to the user
    }
  };

  const handleLogout = () => {
    AuthService.logout();
    setIsAuthenticated(false);
    navigate('/login'); // Redirect to login on logout
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Inventory Management System</h1>
        {isAuthenticated ? (
          <button onClick={handleLogout}>Logout</button>
        ) : null}
      </header>
      <main>
        <Routes>
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Home onLogout={handleLogout} />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Home onLogout={handleLogout} />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />
          {/* Add other routes here, protected by checking isAuthenticated */}
        </Routes>
      </main>
    </div>
  );
}

// Wrapper component to provide Router context for App
function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWrapper;

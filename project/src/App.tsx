import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { sampleEvents } from './data/sampleEvents';
import { useLocalStorage } from './hooks/useLocalStorage';
import { isAuthenticated } from './utils/auth';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';
import LoginForm from './components/admin/LoginForm';
import ChatBot from './components/chatbot/ChatBot';

function App() {
  // useLocalStorage hook should be typed if possible, here it's left generic for simplicity
  const [events, setEvents] = useLocalStorage('events', sampleEvents);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(isAuthenticated());
  }, []);

  const handleAddEvent = (newEvent: any) => {
    setEvents((prev: any[]) => [...prev, newEvent]);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <div className="min-h-screen bg-background text-text-primary">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />
                <HomePage events={events} />
                <Footer />
                <ChatBot />
              </>
            }
          />
          <Route
            path="/admin"
            element={
              isLoggedIn ? (
                <AdminPage 
                  events={events} 
                  onAddEvent={handleAddEvent}
                  onLogout={handleLogout}
                />
              ) : (
                <LoginForm onLogin={handleLogin} />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

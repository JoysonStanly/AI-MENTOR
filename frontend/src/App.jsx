import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Toaster, ToasterProvider } from "@/components/ui/toaster";

// Auth Pages
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';

// App Pages
import Dashboard from '@/pages/Dashboard';
import ResumePage from '@/pages/Resume';
import MentorPage from '@/pages/Mentor';
import LearningPath from '@/pages/LearningPath';
import ProfilePage from '@/pages/Profile';
import NotFound from '@/pages/NotFound';

// Layouts
import AppLayout from '@/components/layout/AppLayout';

// Contexts
import { AuthProvider } from '@/contexts/AuthContext';

// Auth Guard Component
const PrivateRoute = ({ children }) => {
  // TEMPORARY FOR DEVELOPMENT: bypass authentication check
  const bypassAuth = true; // Set to false when you want to enforce authentication
  
  const token = localStorage.getItem('token');
  return token || bypassAuth ? children : <Navigate to="/login" replace />;
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-violet-500">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">AI Mentor</h1>
          <div className="w-16 h-16 border-t-4 border-r-4 border-white rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <AuthProvider>
      <ToasterProvider>
        <Router>
          <div className="app">
            <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route element={
              <PrivateRoute>
                <AppLayout />
              </PrivateRoute>
            }>
              <Route path="/" element={<Dashboard />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/mentor" element={<MentorPage />} />
              <Route path="/learning-path" element={<LearningPath />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
            </Routes>
            
            <Toaster />
          </div>
        </Router>
      </ToasterProvider>
    </AuthProvider>
  );
}

export default App;

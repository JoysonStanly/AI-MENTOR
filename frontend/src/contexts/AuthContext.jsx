import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import jwt_decode from 'jwt-decode';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Configure axios defaults
  axios.defaults.baseURL = 'http://localhost:5000';

  // Check token validity
  const isTokenExpired = (token) => {
    try {
      const decoded = jwt_decode(token);
      return decoded.exp < Date.now() / 1000;
    } catch (error) {
      return true;
    }
  };

  // Set token in axios headers and localStorage
  const setToken = (token) => {
    if (token) {
      localStorage.setItem('token', token);
      axios.defaults.headers.common['x-auth-token'] = token;
    } else {
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['x-auth-token'];
    }
  };

  // Register user
  const register = async (userData) => {
    try {
      const res = await axios.post('/api/auth/register', userData);
      setToken(res.data.token);
      loadUser();
      return { success: true, data: res.data };
    } catch (error) {
      console.error('Register Error:', error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data?.message || 'Registration failed',
      };
    }
  };

  // Login user
  const login = async (credentials) => {
    try {
      const res = await axios.post('/api/auth/login', credentials);
      setToken(res.data.token);
      loadUser();
      return { success: true, data: res.data };
    } catch (error) {
      console.error('Login Error:', error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed',
      };
    }
  };

  // Logout user
  const logout = () => {
    setToken(null);
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  // Load user data
  const loadUser = async () => {
    const token = localStorage.getItem('token');
    
    console.log('Token in localStorage:', token ? 'exists' : 'not found');
    
    // For development purposes - set a mock user if backend is not ready
    const useDevelopmentMockUser = true; // Set to false in production
    
    if (useDevelopmentMockUser) {
      setCurrentUser({
        id: 'dev-user-123',
        name: 'Development User',
        email: 'dev@example.com',
        collegeId: 'urk23ai1078',
        role: 'student',
        profileCompleted: true,
      });
      setIsAuthenticated(true);
      setLoading(false);
      return;
    }
    
    if (token && !isTokenExpired(token)) {
      setToken(token);
      try {
        const res = await axios.get('/api/auth/me');
        setCurrentUser(res.data.user);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Load User Error:', error.response?.data || error.message);
        setToken(null);
        setIsAuthenticated(false);
      }
    } else {
      setToken(null);
      setIsAuthenticated(false);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = {
    currentUser,
    loading,
    isAuthenticated,
    register,
    login,
    logout,
    loadUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {/* Always render children regardless of loading state - for development only */}
      {children}
    </AuthContext.Provider>
  );
};

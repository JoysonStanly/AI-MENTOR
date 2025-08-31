import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    collegeId: '',
    dateOfBirth: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // For development, let's bypass the actual login
      console.log('Login attempted with:', formData);
      
      // Simulate successful login
      setTimeout(() => {
        // Store a fake token
        localStorage.setItem('token', 'fake-auth-token');
        // Navigate to the dashboard
        navigate('/');
      }, 1000);
      
      /* Commented out actual API call for now
      const result = await login(formData);
      
      if (result.success) {
        navigate('/');
      } else {
        setError(result.error);
      }
      */
    } catch (err) {
      setError('Login failed. Please try again.');
      console.error('Login Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-violet-500 px-4 py-12 sm:px-6 lg:px-8">
      <div className="bg-white bg-opacity-10 border border-white border-opacity-20 rounded-xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
          <p className="text-white mt-2">Sign in to your AI Mentor account</p>
        </div>

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 text-white p-3 rounded-md mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="collegeId" className="block text-sm font-medium text-white mb-1">
              College ID
            </label>
            <input
              id="collegeId"
              name="collegeId"
              type="text"
              required
              placeholder="e.g., urk23ai1078"
              className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-white border-opacity-20 text-white"
              value={formData.collegeId}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="dateOfBirth" className="block text-sm font-medium text-white mb-1">
              Date of Birth
            </label>
            <input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              required
              className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-white border-opacity-20 text-white"
              value={formData.dateOfBirth}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>

          <div className="text-center text-white">
            Don't have an account?{' '}
            <Link to="/register" className="text-white font-medium hover:underline">
              Register here
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

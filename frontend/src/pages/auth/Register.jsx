import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const Register = () => {
  const [formData, setFormData] = useState({
    collegeId: '',
    dateOfBirth: '',
    name: '',
    email: '',
    department: '',
    semester: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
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
      // For development, bypass actual API call
      console.log('Register with:', formData);
      // Uncomment when API is ready:
      // const result = await register(formData);
      
      // Simulate successful registration
      setTimeout(() => {
        setIsLoading(false);
        navigate('/login');
      }, 1000);
    } catch (err) {
      setError('Registration failed. Please try again.');
      console.error('Register Error:', err);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
          <p className="text-gray-600 mt-2">Sign up for your AI Mentor account</p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="collegeId" className="block text-gray-700 mb-2">
              College ID
            </label>
            <input
              id="collegeId"
              name="collegeId"
              type="text"
              required
              placeholder="e.g., urk23ai1078"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={formData.collegeId}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="name" className="block text-gray-700 mb-2">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Enter your full name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-gray-700 mb-2">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="dateOfBirth" className="block text-gray-700 mb-2">
              Date of Birth
            </label>
            <input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={formData.dateOfBirth}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="department" className="block text-gray-700 mb-2">
              Department
            </label>
            <input
              id="department"
              name="department"
              type="text"
              required
              placeholder="e.g., Computer Science"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={formData.department}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="semester" className="block text-gray-700 mb-2">
              Semester
            </label>
            <input
              id="semester"
              name="semester"
              type="number"
              required
              min="1"
              max="8"
              placeholder="e.g., 5"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              value={formData.semester}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none"
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>

          <div className="text-center text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-500 hover:text-blue-700">
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;

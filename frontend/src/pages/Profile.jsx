import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

const ProfilePage = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  
  // Mock user profile data
  const mockProfile = {
    name: 'Student User',
    email: 'student@example.com',
    collegeId: 'urk23ai1078',
    dateOfBirth: '2000-01-15',
    program: 'Computer Science',
    year: 3,
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Machine Learning'],
    interests: ['Web Development', 'AI', 'Data Science'],
    about: 'Computer Science student passionate about web development and artificial intelligence.',
    linkedIn: 'https://linkedin.com/in/username',
    github: 'https://github.com/username',
    certifications: [
      { title: 'React Developer', issuer: 'Udemy', date: '2025-05-10' },
      { title: 'Python Data Science', issuer: 'Coursera', date: '2025-03-22' },
    ]
  };

  return (
    <div className="container mx-auto py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-3xl font-bold text-purple-600">
                {mockProfile.name?.charAt(0).toUpperCase()}
              </div>
              <div className="text-center sm:text-left">
                <h1 className="text-2xl font-bold text-white">{mockProfile.name}</h1>
                <p className="text-purple-100">{mockProfile.program} • Year {mockProfile.year}</p>
                <p className="text-purple-100 mt-1">{mockProfile.collegeId}</p>
              </div>
            </div>
          </div>

          {/* Profile Navigation */}
          <div className="border-b dark:border-gray-700">
            <nav className="flex overflow-x-auto">
              <button
                onClick={() => setActiveTab('profile')}
                className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
                  activeTab === 'profile'
                    ? 'border-b-2 border-purple-500 text-purple-600 dark:text-purple-400'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                Profile Info
              </button>
              <button
                onClick={() => setActiveTab('skills')}
                className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
                  activeTab === 'skills'
                    ? 'border-b-2 border-purple-500 text-purple-600 dark:text-purple-400'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                Skills & Interests
              </button>
              <button
                onClick={() => setActiveTab('certifications')}
                className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
                  activeTab === 'certifications'
                    ? 'border-b-2 border-purple-500 text-purple-600 dark:text-purple-400'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                Certifications
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
                  activeTab === 'settings'
                    ? 'border-b-2 border-purple-500 text-purple-600 dark:text-purple-400'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                Settings
              </button>
            </nav>
          </div>

          {/* Profile Content */}
          <div className="p-6">
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Personal Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={mockProfile.name}
                        className="w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                      <input
                        type="email"
                        value={mockProfile.email}
                        className="w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">College ID</label>
                      <input
                        type="text"
                        value={mockProfile.collegeId}
                        className="w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date of Birth</label>
                      <input
                        type="text"
                        value={mockProfile.dateOfBirth}
                        className="w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">About Me</h2>
                  <textarea
                    value={mockProfile.about}
                    rows="4"
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                    readOnly
                  ></textarea>
                </div>
                <div className="flex justify-end">
                  <button className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
                    Edit Profile
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'skills' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {mockProfile.skills.map((skill, index) => (
                      <span 
                        key={index} 
                        className="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full dark:bg-purple-900 dark:text-purple-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Interests</h2>
                  <div className="flex flex-wrap gap-2">
                    {mockProfile.interests.map((interest, index) => (
                      <span 
                        key={index} 
                        className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full dark:bg-blue-900 dark:text-blue-200"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end">
                  <button className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
                    Update Skills
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'certifications' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Certifications</h2>
                {mockProfile.certifications.map((cert, index) => (
                  <div 
                    key={index} 
                    className="bg-gray-50 dark:bg-gray-750 p-4 rounded-md border border-gray-200 dark:border-gray-700"
                  >
                    <h3 className="font-medium text-gray-800 dark:text-gray-100">{cert.title}</h3>
                    <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-2">
                      <span>{cert.issuer}</span>
                      <span>{cert.date}</span>
                    </div>
                  </div>
                ))}
                <div className="flex justify-end">
                  <button className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
                    Add Certification
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Account Settings</h2>
                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-750 p-4 rounded-md border border-gray-200 dark:border-gray-700">
                    <h3 className="font-medium text-gray-800 dark:text-gray-100">Change Password</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Update your password to maintain account security.</p>
                    <button className="mt-3 px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 text-sm rounded-md hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                      Change Password
                    </button>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-750 p-4 rounded-md border border-gray-200 dark:border-gray-700">
                    <h3 className="font-medium text-gray-800 dark:text-gray-100">Email Notifications</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage the emails you want to receive.</p>
                    <button className="mt-3 px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 text-sm rounded-md hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                      Notification Settings
                    </button>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-750 p-4 rounded-md border border-gray-200 dark:border-gray-700">
                    <h3 className="font-medium text-red-600 dark:text-red-400">Delete Account</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Permanently delete your account and all data.</p>
                    <button className="mt-3 px-4 py-2 bg-red-100 text-red-600 text-sm rounded-md hover:bg-red-200 transition-colors">
                      Delete Account
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;

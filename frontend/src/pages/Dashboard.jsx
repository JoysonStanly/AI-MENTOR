import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';

// Charts
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Components
import { Button } from '@/components/ui/button';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const COLORS = ['#8b5cf6', '#3b82f6', '#6366f1', '#a855f7', '#ec4899'];

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Use mock data during development instead of API calls
        // Comment out the API call for now
        // const res = await axios.get('/api/users/dashboard');
        // setDashboardData(res.data.dashboardData);
        
        // Mock data for development
        setDashboardData({
          skillScore: 75,
          resumeCompleteness: 60,
          mentorSessions: 12,
          completedPaths: 3,
          skillDistribution: [
            { name: 'Frontend', value: 65 },
            { name: 'Backend', value: 45 },
            { name: 'DevOps', value: 30 },
            { name: 'Data Science', value: 80 },
            { name: 'Mobile', value: 20 },
          ],
          weeklyActivity: [
            { day: 'Mon', sessions: 3 },
            { day: 'Tue', sessions: 2 },
            { day: 'Wed', sessions: 4 },
            { day: 'Thu', sessions: 1 },
            { day: 'Fri', sessions: 5 },
            { day: 'Sat', sessions: 2 },
            { day: 'Sun', sessions: 0 },
          ],
          recentSessions: [
            { id: 1, title: 'Career Path Discussion', date: '2025-08-25', duration: 25 },
            { id: 2, title: 'Resume Review', date: '2025-08-23', duration: 15 },
            { id: 3, title: 'Interview Preparation', date: '2025-08-20', duration: 30 },
          ]
        });
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="w-16 h-16 border-t-4 border-purple-500 border-solid rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
        {error}
      </div>
    );
  }

  // Mock data for visualization - replace with actual data from API later
  const mockSkillsData = [
    { name: 'React', level: 4 },
    { name: 'Node.js', level: 3 },
    { name: 'MongoDB', level: 2 },
    { name: 'Python', level: 4 },
    { name: 'Machine Learning', level: 3 },
  ];

  const mockCareerDistribution = [
    { name: 'Web Development', value: 40 },
    { name: 'Data Science', value: 30 },
    { name: 'Mobile Development', value: 15 },
    { name: 'DevOps', value: 10 },
    { name: 'UI/UX Design', value: 5 },
  ];

  const skillsData = dashboardData?.skillsData || mockSkillsData;
  const careerDistribution = mockCareerDistribution; // Replace with API data when available

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-xl p-6 md:p-8"
      >
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
          Welcome back, <span className="text-gradient">{currentUser?.name || 'Student'}</span>!
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Let's continue your career journey and skill development.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {/* Resume Completion */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm card-hover">
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 dark:text-gray-300">Resume Completion</h3>
              <span className="text-sm font-bold text-purple-600 dark:text-purple-400">
                {dashboardData?.resumeCompletionPercentage?.toFixed(0) || 0}%
              </span>
            </div>
            <div className="mt-2 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
              <div 
                className="h-full bg-blue-purple-gradient rounded-full" 
                style={{ width: `${dashboardData?.resumeCompletionPercentage || 0}%` }}
              ></div>
            </div>
            <div className="mt-2 text-right">
              <Button 
                variant="link" 
                size="sm" 
                className="text-blue-600 dark:text-blue-400 p-0"
                onClick={() => window.location.href = '/resume'}
              >
                {dashboardData?.hasResume ? 'Update Resume' : 'Create Resume'}
              </Button>
            </div>
          </div>

          {/* Learning Path */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm card-hover">
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 dark:text-gray-300">Learning Progress</h3>
              <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                {dashboardData?.learningPathProgress?.toFixed(0) || 0}%
              </span>
            </div>
            <div className="mt-2 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
              <div 
                className="h-full bg-blue-purple-gradient rounded-full" 
                style={{ width: `${dashboardData?.learningPathProgress || 0}%` }}
              ></div>
            </div>
            <div className="mt-2 text-right">
              <Button 
                variant="link" 
                size="sm" 
                className="text-blue-600 dark:text-blue-400 p-0"
                onClick={() => window.location.href = '/learning-path'}
              >
                {dashboardData?.hasLearningPath ? 'View Path' : 'Create Path'}
              </Button>
            </div>
          </div>

          {/* AI Mentor Sessions */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm card-hover">
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 dark:text-gray-300">AI Mentor</h3>
              <span className="text-sm text-green-600 dark:text-green-400">Available</span>
            </div>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Get personalized career advice and skill recommendations
            </p>
            <div className="mt-2 text-right">
              <Button 
                variant="link" 
                size="sm" 
                className="text-blue-600 dark:text-blue-400 p-0"
                onClick={() => window.location.href = '/mentor'}
              >
                Chat with Mentor
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Skills & Career Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {/* Skills Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 card-hover">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Skills Assessment</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={skillsData} barSize={40}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 5]} />
              <Tooltip />
              <Legend />
              <Bar 
                dataKey="level" 
                name="Skill Level" 
                fill="url(#skillsGradient)" 
              />
              <defs>
                <linearGradient id="skillsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 text-center">
            <Button 
              variant="outline"
              onClick={() => window.location.href = '/profile'}
            >
              Update Skills
            </Button>
          </div>
        </div>

        {/* Career Interests */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 card-hover">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Career Interests</h2>
          
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={careerDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {careerDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          
          <div className="mt-4 text-center">
            <Button 
              variant="outline"
              onClick={() => window.location.href = '/profile'}
            >
              Update Interests
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Recommendations Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {/* Job Recommendations */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 card-hover">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
            Job Recommendations
          </h2>
          
          {dashboardData?.jobRecommendations?.length > 0 ? (
            <ul className="space-y-3">
              {dashboardData.jobRecommendations.slice(0, 3).map((job, index) => (
                <li key={index} className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                  <h3 className="font-medium text-gray-800 dark:text-white">{job.title}</h3>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-600 dark:text-gray-300">{job.company}</span>
                    <span className="text-gray-500 dark:text-gray-400">{job.location}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {job.skills.slice(0, 3).map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                    {job.skills.length > 3 && (
                      <span className="text-xs text-gray-500">+{job.skills.length - 3} more</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p>Complete your profile to get job recommendations</p>
              <Button
                variant="link"
                className="mt-2"
                onClick={() => window.location.href = '/profile'}
              >
                Update Profile
              </Button>
            </div>
          )}
        </div>

        {/* Internship Recommendations */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 card-hover">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
            Internship Opportunities
          </h2>
          
          {dashboardData?.internshipRecommendations?.length > 0 ? (
            <ul className="space-y-3">
              {dashboardData.internshipRecommendations.slice(0, 3).map((internship, index) => (
                <li key={index} className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                  <h3 className="font-medium text-gray-800 dark:text-white">{internship.title}</h3>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-600 dark:text-gray-300">{internship.company}</span>
                    <span className="text-gray-500 dark:text-gray-400">{internship.duration}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {internship.skills.slice(0, 2).map((skill, idx) => (
                        <span 
                          key={idx} 
                          className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      internship.isPaid 
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' 
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}>
                      {internship.isPaid ? 'Paid' : 'Unpaid'}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p>Complete your profile to get internship recommendations</p>
              <Button
                variant="link"
                className="mt-2"
                onClick={() => window.location.href = '/profile'}
              >
                Update Profile
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;

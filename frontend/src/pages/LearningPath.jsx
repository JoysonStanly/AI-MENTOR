import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

const LearningPath = () => {
  const { currentUser } = useAuth();
  const [selectedPath, setSelectedPath] = useState(null);
  
  // Mock learning paths for development
  const mockPaths = [
    {
      id: 1,
      title: 'Full Stack Web Development',
      description: 'Learn modern full-stack development with React, Node.js, and MongoDB',
      completion: 65,
      modules: 12,
      completedModules: 8,
      estimatedHours: 120,
      level: 'Intermediate'
    },
    {
      id: 2,
      title: 'Data Science & Machine Learning',
      description: 'Master data analysis, visualization, and ML algorithms',
      completion: 30,
      modules: 15,
      completedModules: 4,
      estimatedHours: 150,
      level: 'Advanced'
    },
    {
      id: 3,
      title: 'UI/UX Design Fundamentals',
      description: 'Learn the principles of user interface and experience design',
      completion: 80,
      modules: 8,
      completedModules: 6,
      estimatedHours: 60,
      level: 'Beginner'
    }
  ];

  return (
    <div className="container mx-auto py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">Learning Paths</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Personalized learning paths based on your career goals and skills assessment.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Learning Path Cards */}
          {mockPaths.map(path => (
            <div 
              key={path.id} 
              className={`bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden 
                border-2 cursor-pointer hover:shadow-lg transition-shadow
                ${selectedPath === path.id ? 'border-purple-500' : 'border-transparent'}`}
              onClick={() => setSelectedPath(path.id)}
            >
              {/* Path header with colored banner */}
              <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-4">
                <h2 className="text-xl font-bold text-white">{path.title}</h2>
                <div className="flex items-center mt-2">
                  <div className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-purple-600 bg-white">
                    {path.level}
                  </div>
                </div>
              </div>
              
              {/* Path content */}
              <div className="p-4">
                <p className="text-gray-600 dark:text-gray-300 mb-4">{path.description}</p>
                
                {/* Progress bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-300">Your progress</span>
                    <span className="font-medium text-gray-700 dark:text-gray-200">{path.completion}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div 
                      className="bg-purple-600 h-2.5 rounded-full" 
                      style={{ width: `${path.completion}%` }}
                    ></div>
                  </div>
                </div>
                
                {/* Path stats */}
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300">
                  <div>
                    <span className="block font-medium text-gray-800 dark:text-gray-100">{path.completedModules}/{path.modules}</span>
                    <span>Modules</span>
                  </div>
                  <div>
                    <span className="block font-medium text-gray-800 dark:text-gray-100">{path.estimatedHours}</span>
                    <span>Est. Hours</span>
                  </div>
                </div>
              </div>
              
              {/* Action button */}
              <div className="bg-gray-50 dark:bg-gray-750 px-4 py-3 text-right">
                <button className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-md hover:bg-purple-700 transition-colors">
                  {path.completion > 0 ? 'Continue' : 'Start'} Path
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Path details section */}
        {selectedPath && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"
          >
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">
              Path Details
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              This section would contain detailed information about the selected learning path, including
              modules, resources, and learning materials. This is a placeholder for that content.
            </p>
            
            <div className="rounded-md bg-purple-50 dark:bg-purple-900/20 p-4 mb-6">
              <p className="text-purple-800 dark:text-purple-300">
                Your AI Mentor recommends this path based on your skills assessment and career goals.
              </p>
            </div>
            
            <button className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
              View Full Curriculum
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default LearningPath;

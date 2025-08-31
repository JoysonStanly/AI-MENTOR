import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

const ResumePage = () => {
  const { currentUser } = useAuth();
  const [activeSection, setActiveSection] = useState('personal');

  // Placeholder sections for the resume builder
  const sections = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'preview', label: 'Preview' }
  ];

  return (
    <div className="container mx-auto py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">Resume Builder</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Build a professional resume with our AI-powered resume builder. Complete each section below.
        </p>

        {/* Progress */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Your Progress</h2>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: '40%' }}></div>
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-500 dark:text-gray-400">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Section Navigation */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-wrap gap-2">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeSection === section.id 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content - This would be replaced with actual form fields */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
            {sections.find(s => s.id === activeSection)?.label}
          </h2>

          {/* Placeholder Content */}
          <div className="grid gap-4">
            <p className="text-gray-600 dark:text-gray-300">
              This is a placeholder for the {activeSection} section of the resume builder.
              In the full implementation, this would contain form fields relevant to this section.
            </p>
            
            {/* Example form fields */}
            <div className="flex flex-col gap-1 mb-4">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Field 1</label>
              <input
                type="text"
                className="border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                placeholder="Enter information"
              />
            </div>
            
            <div className="flex flex-col gap-1 mb-4">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Field 2</label>
              <input
                type="text"
                className="border border-gray-300 dark:border-gray-600 rounded-md p-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                placeholder="Enter information"
              />
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
              Back
            </button>
            <button className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors">
              Next
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ResumePage;

import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import {
  HomeIcon,
  FileTextIcon,
  BrainIcon,
  GraduationCapIcon,
  UserIcon,
  LogOutIcon,
  SettingsIcon,
  BookOpenIcon
} from 'lucide-react';

const Sidebar = ({ isOpen, isMobile, onToggle, onLogout }) => {
  const { currentUser } = useAuth();

  const sidebarVariants = {
    open: { x: 0 },
    closed: { x: '-100%' }
  };

  const overlayVariants = {
    open: { opacity: 0.5 },
    closed: { opacity: 0 }
  };

  const menuItems = [
    { path: '/', icon: <HomeIcon size={20} />, label: 'Dashboard' },
    { path: '/resume', icon: <FileTextIcon size={20} />, label: 'Resume Builder' },
    { path: '/mentor', icon: <BrainIcon size={20} />, label: 'AI Mentor' },
    { path: '/learning-path', icon: <GraduationCapIcon size={20} />, label: 'Learning Path' },
    { path: '/profile', icon: <UserIcon size={20} />, label: 'Profile' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && isOpen && (
        <motion.div
          initial="closed"
          animate={isOpen ? 'open' : 'closed'}
          variants={overlayVariants}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-black z-40"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <AnimatePresence>
        {(isOpen || !isMobile) && (
          <motion.div
            initial={isMobile ? 'closed' : 'open'}
            animate="open"
            exit="closed"
            variants={isMobile ? sidebarVariants : {}}
            transition={{ duration: 0.3 }}
            className={`fixed top-0 left-0 h-full z-50 w-64 bg-white dark:bg-gray-800 shadow-lg`}
          >
            {/* Logo */}
            <div className="p-6 flex items-center justify-center border-b dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <BookOpenIcon size={28} className="text-purple-600" />
                <h1 className="text-2xl font-bold text-gradient bg-blue-purple-gradient">AI Mentor</h1>
              </div>
            </div>

            {/* User info */}
            <div className="p-4 border-b dark:border-gray-700">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-purple-200 dark:bg-purple-900 flex items-center justify-center">
                  {currentUser?.profilePicture ? (
                    <img 
                      src={currentUser.profilePicture} 
                      alt={currentUser?.name || 'User'} 
                      className="w-full h-full rounded-full object-cover" 
                    />
                  ) : (
                    <span className="text-lg font-medium text-purple-700 dark:text-purple-300">
                      {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  )}
                </div>
                <div className="overflow-hidden">
                  <h3 className="font-medium text-gray-800 dark:text-gray-200 truncate">
                    {currentUser?.name || 'Student User'}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {currentUser?.collegeId || 'urk23ai1078'}
                  </p>
                </div>
              </div>
            </div>

            {/* Menu items */}
            <nav className="p-4">
              <ul className="space-y-2">
                {menuItems.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) => 
                        `flex items-center space-x-3 p-3 rounded-lg transition-colors
                        ${isActive 
                          ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' 
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/30'
                        }`
                      }
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Bottom actions */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t dark:border-gray-700">
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={onLogout}
                    className="flex w-full items-center space-x-3 p-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/30"
                  >
                    <LogOutIcon size={20} />
                    <span>Logout</span>
                  </button>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;

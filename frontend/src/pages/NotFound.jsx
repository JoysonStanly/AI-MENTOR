import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-violet-500 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass text-center bg-white bg-opacity-10 backdrop-blur-lg border border-white border-opacity-20 rounded-xl p-8 max-w-md"
      >
        <div className="text-6xl font-bold text-white mb-4">404</div>
        <h1 className="text-3xl font-bold text-white mb-4">Page Not Found</h1>
        <p className="text-white/80 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button 
          onClick={() => window.location.href = '/'}
          className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors duration-200"
        >
          Return to Dashboard
        </button>
      </motion.div>
    </div>
  );
};

export default NotFound;

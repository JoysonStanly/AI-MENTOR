import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { SendIcon, Loader2, BrainIcon, TrashIcon } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';

const MentorPage = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [topic, setTopic] = useState('Career Guidance');
  const [isTyping, setIsTyping] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sessionsLoading, setSessionsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { currentUser } = useAuth();

  // Topics for the mentor
  const topics = [
    'Career Guidance',
    'Skill Development',
    'Resume Advice',
    'Interview Preparation',
    'Job Search',
    'Internship Opportunities',
  ];

  // Fetch user sessions
  useEffect(() => {
    const fetchSessions = async () => {
      setSessionsLoading(true);
      try {
        const res = await axios.get('/api/mentor/sessions');
        setSessions(res.data.sessions);
      } catch (error) {
        console.error('Error fetching sessions:', error);
      } finally {
        setSessionsLoading(false);
      }
    };

    fetchSessions();
  }, []);

  // Load session if selected
  useEffect(() => {
    const loadSession = async () => {
      if (currentSessionId) {
        setLoading(true);
        try {
          const res = await axios.get(`/api/mentor/sessions/${currentSessionId}`);
          setMessages(res.data.session.messages);
          setTopic(res.data.session.topic);
        } catch (error) {
          console.error('Error loading session:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    loadSession();
  }, [currentSessionId]);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!input.trim()) return;

    // Add user message to UI
    const userMessage = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      // If we have a session ID, we're continuing a conversation
      if (currentSessionId) {
        // Create or continue session
        await axios.post('/api/mentor/sessions', {
          topic,
          message: userMessage.content,
        });

        // Get AI response
        const res = await axios.get(`/api/mentor/sessions/${currentSessionId}/response`);
        
        // Add AI response to UI
        setMessages(prev => [
          ...prev, 
          { 
            role: 'assistant', 
            content: res.data.message, 
            timestamp: new Date() 
          }
        ]);
      } else {
        // Create new session
        const sessionRes = await axios.post('/api/mentor/sessions', {
          topic,
          message: userMessage.content,
        });

        // Set the current session ID
        setCurrentSessionId(sessionRes.data.sessionId);

        // Get AI response
        const res = await axios.get(`/api/mentor/sessions/${sessionRes.data.sessionId}/response`);
        
        // Add AI response to UI
        setMessages(prev => [
          ...prev, 
          { 
            role: 'assistant', 
            content: res.data.message, 
            timestamp: new Date() 
          }
        ]);

        // Refresh sessions list
        const sessionsRes = await axios.get('/api/mentor/sessions');
        setSessions(sessionsRes.data.sessions);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      // Show error message in UI
      setMessages(prev => [
        ...prev, 
        { 
          role: 'assistant', 
          content: "Sorry, I'm having trouble responding right now. Please try again later.", 
          timestamp: new Date() 
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const startNewSession = () => {
    setCurrentSessionId(null);
    setMessages([]);
    setTopic('Career Guidance');
  };

  const selectSession = (sessionId) => {
    setCurrentSessionId(sessionId);
  };

  const deleteSession = async (sessionId, e) => {
    e.stopPropagation();
    
    try {
      await axios.delete(`/api/mentor/sessions/${sessionId}`);
      
      // Remove from UI
      setSessions(prev => prev.filter(session => session._id !== sessionId));
      
      // If deleting current session, start a new one
      if (sessionId === currentSessionId) {
        startNewSession();
      }
    } catch (error) {
      console.error('Error deleting session:', error);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-4">
      {/* Sessions Sidebar */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full md:w-64 bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden flex flex-col"
      >
        <div className="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
          <h2 className="font-bold text-gray-800 dark:text-white">Chat History</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2">
          {sessionsLoading ? (
            <div className="flex justify-center items-center h-20">
              <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
            </div>
          ) : sessions.length > 0 ? (
            <ul className="space-y-1">
              {sessions.map(session => (
                <li 
                  key={session._id}
                  className={`p-2 rounded-lg cursor-pointer flex justify-between items-center group ${
                    currentSessionId === session._id 
                      ? 'bg-purple-100 dark:bg-purple-900/30' 
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700/30'
                  }`}
                  onClick={() => selectSession(session._id)}
                >
                  <div className="truncate flex-1">
                    <p className="font-medium text-sm text-gray-800 dark:text-gray-200">
                      {session.topic}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {new Date(session.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button 
                    className="opacity-0 group-hover:opacity-100 p-1 text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400"
                    onClick={(e) => deleteSession(session._id, e)}
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p>No conversations yet</p>
              <p className="text-sm mt-1">Start a new chat to get advice</p>
            </div>
          )}
        </div>
        
        <div className="p-3 border-t dark:border-gray-700">
          <Button 
            onClick={startNewSession}
            variant="outline" 
            className="w-full"
          >
            New Conversation
          </Button>
        </div>
      </motion.div>

      {/* Chat Area */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 flex flex-col bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
      >
        {/* Chat Header */}
        <div className="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <BrainIcon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h2 className="font-bold text-gray-800 dark:text-white">AI Mentor</h2>
          </div>
          
          <select 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="bg-white dark:bg-gray-700 text-gray-800 dark:text-white text-sm rounded-md border border-gray-300 dark:border-gray-600 px-3 py-1"
          >
            {topics.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {loading ? (
            <div className="flex justify-center items-center h-full">
              <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
            </div>
          ) : messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-4">
                <BrainIcon className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                How can I help you today?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-md">
                Ask me about career guidance, skill development, resume advice, or any questions about your professional journey.
              </p>
            </div>
          ) : (
            <>
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700/50 text-gray-800 dark:text-gray-200'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{message.content}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.role === 'user'
                          ? 'text-purple-200'
                          : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-gray-700/50 rounded-2xl px-4 py-3 text-gray-800 dark:text-gray-200">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500 animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500 animate-bounce" style={{ animationDelay: '0.4s' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSendMessage} className="p-4 border-t dark:border-gray-700 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your career question..."
            className="flex-1 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-600 focus:border-transparent text-gray-800 dark:text-white"
            disabled={isTyping || loading}
          />
          <Button
            type="submit"
            disabled={!input.trim() || isTyping || loading}
            className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-lg"
          >
            {isTyping ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <SendIcon className="w-5 h-5" />
            )}
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default MentorPage;

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, Fragment, useCallback, useRef } from "react";
import { FaBell, FaUserCircle, FaSearch, FaPlus, FaSignOutAlt, FaCog, FaUser, FaKeyboard, FaRobot, FaTimes, FaPaperPlane } from "react-icons/fa";
import { Menu, Transition, Dialog } from "@headlessui/react";
import { useAuth } from "../context/AuthContext";
import { showInfo } from "../utils/toast";

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

const keyboardShortcuts = [
  { key: '/', action: 'Focus search bar' },
  { key: 'n', action: 'New post' },
  { key: 's', action: 'Search' },
  { key: 'esc', action: 'Close modals/dropdowns' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI assistant. How can I help you today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const searchInputRef = useRef(null);
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Setup keyboard shortcuts
  const handleKeyDown = useCallback((e) => {
    // Only trigger when not in an input field
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    // Close modals/dropdowns with Escape
    if (e.key === 'Escape') {
      setIsShortcutsOpen(false);
      document.activeElement.blur();
    }

    // Focus search on '/'
    if (e.key === '/' && searchInputRef.current) {
      e.preventDefault();
      searchInputRef.current.focus();
    }

    // New post on 'n'
    if (e.key === 'n' && user) {
      e.preventDefault();
      navigate('/new-post');
    }

    // Search on 's'
    if (e.key === 's') {
      e.preventDefault();
      if (searchInputRef.current) {
        searchInputRef.current.focus();
      } else {
        navigate('/search');
      }
    }

    // Show shortcuts on '?'
    if (e.key === '?') {
      e.preventDefault();
      setIsShortcutsOpen(true);
    }
  }, [navigate, user]);

  useEffect(() => {
    // Show keyboard shortcuts info on first visit
    const hasSeenShortcuts = localStorage.getItem('hasSeenShortcuts');
    if (!hasSeenShortcuts) {
      setTimeout(() => {
        showInfo('Press ? to see keyboard shortcuts');
        localStorage.setItem('hasSeenShortcuts', 'true');
      }, 3000);
    }

    // Add event listeners
    window.addEventListener('keydown', handleKeyDown);
    
    // Force light mode
    document.documentElement.classList.remove('dark');
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      // Clear search after navigation
      setSearchQuery('');
    }
  };

  const handleAISendMessage = async (e) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: aiInput,
      sender: 'user',
      timestamp: new Date()
    };

    setAiMessages(prev => [...prev, userMessage]);
    setAiInput('');
    setIsAiLoading(true);

    try {
      // In a real app, you would call your AI service here
      // For now, we'll simulate a response
      const response = await new Promise(resolve => 
        setTimeout(() => {
          const responses = [
            "I'm a simulated AI response. In a real implementation, I would connect to an AI service to provide helpful answers.",
            "I can help you find information and answer questions about this platform.",
            "You can ask me about forum features, how to post questions, or any other topic.",
            "I'm here to help! What would you like to know?"
          ];
          resolve(responses[Math.floor(Math.random() * responses.length)]);
        }, 1000)
      );

      const aiResponse = {
        id: Date.now() + 1,
        text: response,
        sender: 'ai',
        timestamp: new Date()
      };
      
      setAiMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting to the AI service. Please try again later.",
        sender: 'ai',
        timestamp: new Date()
      };
      setAiMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleQuickQuestion = async (question) => {
    setAiInput(question);
    // Simulate form submission
    const e = { preventDefault: () => {} };
    await handleAISendMessage(e);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: 'home' },
    { name: 'Popular', path: '/popular', icon: 'trending' },
    { name: 'Categories', path: '/categories', icon: 'category' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-indigo-700 to-purple-700 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center transition-all duration-300 group-hover:bg-white/20">
                <span className="text-white font-bold text-xl">LF</span>
              </div>
              <span className="text-2xl font-bold text-white">
                Learnato
              </span>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                    location.pathname === link.path
                      ? 'text-white bg-white/20 backdrop-blur-sm shadow-md'
                      : 'text-indigo-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.icon === 'home' && <span>🏠</span>}
                  {link.icon === 'trending' && <span>🔥</span>}
                  {link.icon === 'category' && <span>📚</span>}
                  <span>{link.name}</span>
                </Link>
              ))}
              {user && (
                <Link
                  to="/new-post"
                  className="ml-2 px-4 py-2 bg-white text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-all duration-200 flex items-center space-x-2"
                >
                  <FaPlus className="h-3.5 w-3.5" />
                  <span>New Post</span>
                </Link>
              )}
            </nav>
          </div>

          <div className="flex-1 max-w-xl px-4 hidden md:block">
            <form onSubmit={handleSearch} className="relative w-full max-w-md">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaSearch className="h-4 w-4 text-indigo-200" />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-4 py-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent text-sm transition-all duration-200"
                placeholder="Search discussions... (Press / to focus)"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <kbd className="px-2 py-1 text-xs text-indigo-200 bg-white/10 rounded">/</kbd>
              </div>
            </form>
          </div>

          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setShowAIAssistant(!showAIAssistant)}
              className={`p-2 rounded-full transition-colors ${showAIAssistant ? 'bg-white/20 text-white' : 'text-indigo-100 hover:bg-white/10'}`}
              title="AI Assistant"
            >
              <FaRobot className="h-5 w-5" />
            </button>
            
            {user ? (
              <>
                <Link 
                  to="/new-post" 
                  className="hidden md:flex items-center px-4 py-2 rounded-lg text-sm font-medium text-indigo-700 bg-white hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/30 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  <FaPlus className="h-4 w-4 mr-2" />
                  <span>New Post</span>
                </Link>

                <button className="p-2 rounded-full text-indigo-100 hover:bg-white/10 relative transition-colors">
                  <FaBell className="h-5 w-5" />
                  <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-indigo-700"></span>
                </button>

                {/* Profile dropdown */}
                <Menu as="div" className="relative ml-3">
                  <div>
                    <Menu.Button className="flex rounded-full bg-white/20 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-indigo-700 transition-all">
                      <span className="sr-only">Open user menu</span>
                      {user.avatar ? (
                        <img
                          className="h-8 w-8 rounded-full"
                          src={user.avatar}
                          alt={user.name}
                        />
                      ) : (
                        <div className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                          {user.name ? user.name.charAt(0).toUpperCase() : <FaUser className="h-4 w-4" />}
                        </div>
                      )}
                    </Menu.Button>
                  </div>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-xl bg-white py-2 shadow-2xl ring-1 ring-indigo-100 focus:outline-none border border-indigo-50 overflow-hidden transition-all duration-200">
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            to="/profile"
                            className={classNames(
                              active ? 'bg-indigo-50' : '',
                              'block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-indigo-50 transition-colors duration-150 flex items-center'
                            )}
                          >
                            <div className="flex items-center">
                              <FaUser className="mr-3 h-4 w-4 text-indigo-500" />
                              <span className="text-gray-800">Your Profile</span>
                            </div>
                          </Link>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            to="/settings"
                            className={classNames(
                              active ? 'bg-indigo-50' : '',
                              'block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-indigo-50 transition-colors duration-150 flex items-center'
                            )}
                          >
                            <div className="flex items-center">
                              <FaCog className="mr-3 h-4 w-4 text-indigo-500" />
                              <span className="text-gray-800">Settings</span>
                            </div>
                          </Link>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            onClick={handleLogout}
                            className={classNames(
                              active ? 'bg-red-50 text-red-700' : 'text-gray-700',
                              'w-full text-left px-4 py-3 text-sm font-medium hover:bg-red-50 hover:text-red-700 transition-colors duration-150 flex items-center border-t border-gray-100 mt-1'
                            )}
                          >
                            <FaSignOutAlt className="mr-3 h-4 w-4" />
                            <span className="font-medium">Sign out</span>
                          </button>
                        )}
                      </Menu.Item>
                    </Menu.Items>
                  </Transition>
                </Menu>

                {/* Keyboard Shortcuts Modal */}
                <Transition appear show={isShortcutsOpen} as={Fragment}>
                  <Dialog as="div" className="fixed inset-0 z-50 overflow-y-auto" onClose={() => setIsShortcutsOpen(false)}>
                    <div className="min-h-screen px-4 text-center">
                      <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                      >
                        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
                      </Transition.Child>

                      <span className="inline-block h-screen align-middle" aria-hidden="true">
                        &#8203;
                      </span>

                      <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0 scale-95"
                        enterTo="opacity-100 scale-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100 scale-100"
                        leaveTo="opacity-0 scale-95"
                      >
                        <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
                          <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900 flex items-center">
                            <FaKeyboard className="mr-2 text-indigo-600" />
                            Keyboard Shortcuts
                          </Dialog.Title>
                          <div className="mt-4">
                            <div className="space-y-2">
                              {keyboardShortcuts.map((shortcut) => (
                                <div key={shortcut.key} className="flex justify-between items-center py-2 border-b border-gray-100">
                                  <span className="text-gray-700">{shortcut.action}</span>
                                  <kbd className="px-2 py-1 text-xs font-semibold text-gray-700 bg-gray-100 rounded">
                                    {shortcut.key}
                                  </kbd>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="mt-6 flex justify-end">
                            <button
                              type="button"
                              className="px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-100 rounded-md hover:bg-indigo-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500"
                              onClick={() => setIsShortcutsOpen(false)}
                            >
                              Got it!
                            </button>
                          </div>
                        </div>
                      </Transition.Child>
                    </div>
                  </Dialog>
                </Transition>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="hidden md:block px-4 py-2 rounded-lg text-sm font-medium text-indigo-100 hover:text-white hover:bg-white/10 transition-colors"
                >
                  Sign in
                </Link>
                <Link 
                  to="/signup" 
                  className="hidden md:block px-4 py-2 rounded-lg text-sm font-medium text-indigo-700 bg-white hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/30 transition-colors shadow-md"
                >
                  Sign up
                </Link>
                
                <div className="md:hidden">
                  <button className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                    </svg>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      
      {/* AI Assistant Panel */}
      {showAIAssistant && (
        <div className="md:absolute md:right-4 md:top-16 w-full md:w-96 bg-white rounded-lg shadow-xl overflow-hidden z-50 flex flex-col" style={{ maxHeight: '80vh' }}>
          <div className="p-4 bg-indigo-600 text-white flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <FaRobot className="h-5 w-5" />
              <h3 className="font-medium">AI Assistant</h3>
            </div>
            <button 
              onClick={() => setShowAIAssistant(false)}
              className="text-white hover:text-indigo-200 transition-colors"
              aria-label="Close AI Assistant"
            >
              <FaTimes className="h-4 w-4" />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {aiMessages.map((message) => (
              <div 
                key={message.id} 
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-xs md:max-w-md rounded-lg px-4 py-2 ${
                    message.sender === 'user' 
                      ? 'bg-indigo-100 text-indigo-900' 
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {isAiLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 rounded-lg px-4 py-2 max-w-xs">
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-indigo-600"></div>
                    <span className="text-sm">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={el => {
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }} />
          </div>
          
          <div className="p-4 border-t border-gray-200">
            <div className="flex flex-wrap gap-2 mb-3">
              <button
                onClick={() => handleQuickQuestion("What's this page about?")}
                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-full transition-colors"
              >
                What's this page about?
              </button>
              <button
                onClick={() => handleQuickQuestion("Find related discussions")}
                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1 rounded-full transition-colors"
              >
                Find related discussions
              </button>
            </div>
            <form onSubmit={handleAISendMessage} className="flex space-x-2">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                disabled={isAiLoading}
              />
              <button
                type="submit"
                disabled={!aiInput.trim() || isAiLoading}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <FaPaperPlane className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}

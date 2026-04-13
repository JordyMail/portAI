import { X, PanelLeft, Search, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navItems, recentProjects } from '../../data/navigation';

const Sidebar = ({ isOpen, isMobile, isMinimized, onClose, onMinimize }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showContent, setShowContent] = useState(!isMinimized);
  const location = useLocation();

  // Handle content visibility during animation
  useEffect(() => {
    if (!isAnimating) {
      const timer = setTimeout(() => {
        setShowContent(!isMinimized);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isMinimized, isAnimating]);

  const handleMinimize = () => {
    setIsAnimating(true);
    onMinimize();
    setTimeout(() => setIsAnimating(false), 300);
  };

  const isActivePath = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <aside 
        id="sidebar"
        className={`${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed md:relative md:translate-x-0 transition-all duration-500 ease-in-out z-50 bg-white flex flex-col border-r border-gray-200 shadow-xl h-full overflow-y-auto ${
          isMinimized && !isMobile ? 'w-20' : 'w-64'
        }`}
        style={{
          transitionProperty: 'width, transform',
          transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        <div className={`p-4 flex flex-col h-full transition-opacity duration-300 ${
          isAnimating ? 'opacity-50' : 'opacity-100'
        }`}>
          {/* Top Sidebar - Controls */}
          <div className="flex justify-between items-center mb-6">
            {(!isMinimized || isMobile) ? (
              <>
                <Link 
                  to="/"
                  onClick={() => {
                    if (isMobile) onClose();
                  }}
                  className="flex items-center gap-2 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    {/* // I will add image here later */}
                    <span className="text-blue-600 text-sm font-bold">JM</span>
                  </div>
                </Link>
                <button 
                  onClick={onClose} 
                  className="p-2 hover:bg-blue-100 rounded-lg transition-all duration-200 hover:scale-105 md:hidden"
                >
                  <X size={18} className="text-gray-400" />
                </button>
                <button 
                  onClick={handleMinimize} 
                  className="p-2 hover:bg-blue-100 rounded-lg transition-all duration-200 hover:scale-105 hidden md:block"
                  title="Minimize sidebar"
                >
                  <PanelLeft size={18} className="text-gray-400 transition-transform duration-300 hover:rotate-12" />
                </button>
              </>
            ) : (
              <div className="w-full flex justify-center">
                <button 
                  onClick={handleMinimize} 
                  className="p-2 hover:bg-blue-100 rounded-lg transition-all duration-200 hover:scale-105"
                  title="Expand sidebar"
                >
                  <PanelLeft size={18} className="text-gray-400 transition-transform duration-300 hover:rotate-12" />
                </button>
              </div>
            )}
          </div>

          {/* Nav Items - Minimized Mode */}
          {isMinimized && !isMobile ? (
            // Minimized navigation - only icons
            <nav className="space-y-2 mb-8">
              {navItems.map((item, idx) => {
                const isActive = isActivePath(item.path);
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => {
                      if (isMobile) onClose();
                    }}
                    className={`flex justify-center items-center p-2.5 rounded-lg transition-all duration-200 group relative transform hover:scale-105 ${
                      isActive 
                        ? 'bg-blue-100 text-white' 
                        : 'hover:bg-blue-100 text-gray-400'
                    }`}
                    title={item.name}
                    style={{
                      animation: `fadeInRight 0.3s ease-out ${idx * 0.03}s backwards`
                    }}
                  >
                    <item.icon size={20} className={`transition-colors duration-200 ${
                      isActive ? 'text-white' : 'group-hover:text-blue-400'
                    }`} />
                    {/* Tooltip on hover */}
                    <span className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap z-50 pointer-events-none transform group-hover:translate-x-0 -translate-x-1">
                      {item.name}
                    </span>
                  </Link>
                );
              })}
            </nav>
          ) : (
            // Expanded navigation - with text
            showContent && (
              <>
                <nav className="space-y-1 mb-8">
                  {navItems.map((item, idx) => {
                    const isActive = isActivePath(item.path);
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => {
                          if (isMobile) onClose();
                        }}
                        className={`flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-all duration-200 group transform hover:translate-x-1 ${
                          isActive 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'hover:bg-blue-100 text-gray-500'
                        }`}
                        style={{
                          animation: `slideInFromLeft 0.3s ease-out ${idx * 0.05}s backwards`
                        }}
                      >
                        <item.icon size={18} className={`transition-colors duration-200 ${
                          isActive ? 'text-blue-700' : 'group-hover:text-blue-400'
                        }`} />
                        <span className={isActive ? 'text-blue-700' : 'group-hover:text-blue-700'}>
                          {item.name}
                        </span>
                      </Link>
                    );
                  })}
                </nav>

                {/* Recent Projects Section - Hide scrollbar but keep scrolling */}
                <div className="flex-1 overflow-y-auto scrollbar-hide">
                  <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 transition-all duration-300">
                    Recent Projects
                  </h3>
                  <div className="space-y-1">
                    {recentProjects.map((project, i) => (
                      <button 
                        key={i} 
                        className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:bg-blue-100 hover:text-blue-700 rounded-lg truncate transition-all duration-200 transform hover:translate-x-1"
                        style={{
                          animation: `fadeInUp 0.3s ease-out ${i * 0.03}s backwards`
                        }}
                      >
                        {project}
                      </button>
                    ))}
                  </div>
                </div>

                {/* User Profile at bottom */}
                <div className="pt-4 mt-4 border-t border-gray-800 animate-in slide-in-from-bottom-2 duration-500">
                  <Link 
                    to="/profile"
                    className="flex items-center gap-3 px-2 py-2 hover:bg-blue-100   rounded-lg transition-all duration-200 cursor-pointer group transform hover:translate-x-1"
                  >
                    <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <span className="text-blue-600 text-sm font-medium">JM</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-black truncate">Jordy Mail</p>
                      <p className="text-xs text-gray-500 truncate">jordy@portfolio.com</p>
                    </div>
                  </Link>
                </div>
              </>
            )
          )}
        </div>
      </aside>

      {/* Add global styles for animations and scrollbar hiding */}
      <style jsx global>{`
        /* Hide scrollbar for Chrome, Safari and Opera */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        /* Hide scrollbar for IE, Edge and Firefox */
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        /* Custom animations */
        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-in-from-bottom-2 {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-in {
          animation-fill-mode: forwards;
        }

        .fade-in {
          animation-name: fade-in;
          animation-duration: 0.3s;
        }

        .slide-in-from-bottom-2 {
          animation-name: slide-in-from-bottom-2;
          animation-duration: 0.4s;
        }

        /* Smooth transitions for all elements */
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        /* Improve scroll behavior */
        .overflow-y-auto {
          scroll-behavior: smooth;
        }
      `}</style>
    </>
  );
};

export default Sidebar;
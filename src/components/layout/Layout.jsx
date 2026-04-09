import { useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useSidebar } from '../../hooks/useSidebar';

const Layout = ({ children }) => {
  const { 
    sidebarOpen, 
    isMobile, 
    isMinimized, 
    closeSidebar, 
    openSidebar,
    minimizeSidebar 
  } = useSidebar();

  // Handle outside click to close sidebar on mobile
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMobile && sidebarOpen) {
        const sidebar = document.getElementById('sidebar');
        const toggleBtn = document.getElementById('sidebar-toggle');
        if (sidebar && !sidebar.contains(e.target) && toggleBtn && !toggleBtn.contains(e.target)) {
          closeSidebar();
        }
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobile, sidebarOpen, closeSidebar]);

  return (
    <div className="flex h-screen bg-white text-gray-900 overflow-hidden font-sans">
      
      {/* Overlay for mobile */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        isMobile={isMobile}
        isMinimized={isMinimized}
        onClose={closeSidebar}
        onMinimize={minimizeSidebar}
      />

      {/* Main Content */}
      <main className={`flex-1 flex flex-col relative overflow-hidden bg-white transition-all duration-300`}>
        <Header 
          onMenuClick={openSidebar}
          onMinimizeSidebar={minimizeSidebar}
          isMinimized={isMinimized}
        />
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
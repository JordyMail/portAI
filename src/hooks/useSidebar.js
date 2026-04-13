import { useState, useEffect } from 'react';

export const useSidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarOpen(false);
        setIsMinimized(false);
      } else {
        setSidebarOpen(false);
        setIsMinimized(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);
  const openSidebar = () => setSidebarOpen(true);
  
  const minimizeSidebar = () => {
    if (!isMobile) {
      setIsMinimized(!isMinimized);
      setSidebarOpen(true); // Pastikan sidebar tetap terbuka saat di-minimize
    }
  };

  return {
    sidebarOpen,
    isMobile,
    isMinimized,
    toggleSidebar,
    closeSidebar,
    openSidebar,
    minimizeSidebar
  };
};
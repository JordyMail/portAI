import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Memaksa window untuk scroll ke koordinat 0,0 (atas-kiri)
    window.scrollTo(0, 0);
  }, [pathname]); // Akan berjalan setiap kali 'pathname' (URL) berubah

  return null;
};

export default ScrollToTop;
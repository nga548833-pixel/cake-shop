import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

declare global {
  interface Window {
    initCakePlugins: () => void;
  }
}

const Layout: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    // Re-initialize jQuery plugins on route change
    if (window.initCakePlugins) {
      window.initCakePlugins();
    }
    
    // Handle scroll to top on route change
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="layout">
      {/* Page Preloder */}
      <div id="preloder">
        <div className="loader"></div>
      </div>

      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;

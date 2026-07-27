import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import AiPet from './components/AiPet';
import BackgroundManager from './components/BackgroundManager';
import Home from './pages/Home';
import Resume from './pages/Resume';
import Blogs from './pages/Blogs';
import Work from './pages/Work';

import './css/common.css';
import './css/home.css';
import './css/contact.css';
import './css/work.css';
import './css/blogs.css';
import './css/resume.css';

function ScrollToTopAndInit() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    // Theme sync based on route
    if (location.pathname === '/blogs') {
      // Clean up global theme classes
      document.body.classList.remove('rain', 'snow', 'sun', 'forest', 'aurora', 'new');
      
      // Apply blogs specific theme (light-mode or dark)
      const isLight = localStorage.getItem('theme') === 'light';
      if (isLight) {
        document.body.classList.add('light-mode');
      } else {
        document.body.classList.remove('light-mode');
      }
    } else {
      // Clean up blogs specific theme
      document.body.classList.remove('light-mode');
      
      // Re-apply global theme
      const savedTheme = localStorage.getItem('aayush_theme') || 'new';
      document.body.classList.remove('rain', 'snow', 'sun', 'forest', 'aurora', 'new');
      if (savedTheme !== 'space') {
        document.body.classList.add(savedTheme);
      }
    }

    setTimeout(() => {
      document.dispatchEvent(new Event('app-ready'));
    }, 500);
  }, [location.pathname]);

  return null;
}

function AppContent() {
  const location = useLocation();
  const isBlogsPage = location.pathname === '/blogs';

  return (
    <>
      <ScrollToTopAndInit />
      {!isBlogsPage && (
        <>
          <BackgroundManager />
          <div id="dynamic-bg-container"></div>
          <canvas id="rain-canvas"></canvas>
          <canvas id="snow-canvas"></canvas>
        </>
      )}

      <div className="page-wrapper">
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/work" element={<Work />} />
        </Routes>
        
        <Footer />
      </div>

      <ContactModal />
      <AiPet />
    </>
  );
}

function App() {
  useEffect(() => {
    // Load pet script
    const loadScript = (src) => {
      return new Promise((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve();
        const script = document.createElement('script');
        script.src = src;
        script.async = false;
        script.onload = resolve;
        document.body.appendChild(script);
      });
    };

    loadScript('/js/pet.js');
  }, []);

  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

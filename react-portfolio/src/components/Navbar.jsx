import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { initSparklesCanvas } from '../utils/themeHelpers';

const THEMES = {
  space: { label: 'Night Mode', icon: 'ph-planet', type: 'image', src: '/images/night.jpg' },
  rain: { label: 'Rain Mode', icon: 'ph-cloud-rain', type: 'image', src: '/images/rain.jpg' },
  snow: { label: 'Snow Mode', icon: 'ph-snowflake', type: 'video', src: '/videos/snow.mp4' },
  sun: { label: 'Sunny Mode', icon: 'ph-sun', type: 'video', src: '/videos/sunny.mp4' },
  forest: { label: 'Forest Mode', icon: 'ph-tree-evergreen', type: 'video', src: '/videos/2.mp4' },
  new: { label: 'Aesthetic Mode', icon: 'ph-sparkles', type: 'code' }
};


function Navbar() {
  const location = useLocation();
  const [themeOpen, setThemeOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(localStorage.getItem('aayush_theme') || 'space');
  const [isBlogsLight, setIsBlogsLight] = useState(localStorage.getItem('theme') === 'light');

  const toggleBlogsTheme = (e) => {
    e.stopPropagation();
    const nextLight = !isBlogsLight;
    if (nextLight) {
      document.body.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    }
    setIsBlogsLight(nextLight);
    window.dispatchEvent(new Event('theme-changed'));
  };

  const applyTheme = (themeName) => {
    const config = THEMES[themeName];
    if (!config) return;

    document.body.classList.remove('rain', 'snow', 'sun', 'forest', 'aurora', 'new');
    if (themeName !== 'space') document.body.classList.add(themeName);
    localStorage.setItem('aayush_theme', themeName);
    setCurrentTheme(themeName);

    const bgContainer = document.getElementById('dynamic-bg-container');
    if (bgContainer) {
      bgContainer.innerHTML = '';
      const newLayer = document.createElement('div');
      newLayer.className = 'bg-layer';
      newLayer.id = `bg-${themeName}`;

      let mediaElement;
      if (config.type === 'video') {
        const encodedSrc = encodeURI(config.src);
        mediaElement = document.createElement('video');
        mediaElement.src = encodedSrc;
        mediaElement.autoplay = true;
        mediaElement.muted = true;
        mediaElement.loop = true;
        mediaElement.setAttribute('playsinline', '');
        newLayer.appendChild(mediaElement);
      } else if (config.type === 'image') {
        const encodedSrc = encodeURI(config.src);
        mediaElement = document.createElement('img');
        mediaElement.src = encodedSrc;
        newLayer.appendChild(mediaElement);
      } else if (config.type === 'code') {
        mediaElement = document.createElement('canvas');
        mediaElement.className = 'code-bg-canvas';
        newLayer.appendChild(mediaElement);
        initSparklesCanvas(mediaElement);
      }
      bgContainer.appendChild(newLayer);
    }
    setThemeOpen(false);
  };

  useEffect(() => {
    if (location.pathname !== '/blogs') {
      applyTheme(currentTheme);
    }
    const clickHandler = () => setThemeOpen(false);
    document.addEventListener('click', clickHandler);
    return () => document.removeEventListener('click', clickHandler);
  }, []);

  useEffect(() => {
    if (location.pathname === '/blogs') {
      const handleThemeChange = () => {
        setIsBlogsLight(document.body.classList.contains('light-mode'));
      };
      window.addEventListener('theme-changed', handleThemeChange);
      // Sync initial state
      setIsBlogsLight(document.body.classList.contains('light-mode'));
      return () => window.removeEventListener('theme-changed', handleThemeChange);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== '/blogs') {
      applyTheme(currentTheme);
    }
  }, [location.pathname]);

  const selectedThemeObj = THEMES[currentTheme];

  if (location.pathname === '/blogs') {
    return (
      <nav className="top-nav">
        <div className="nav-left">
          <Link to="/" className="nav-logo">
            <div className="logo-icon">
              <svg viewBox="0 0 32 32">
                <path d="M16 2L2 28H9.5L16 15.5L22.5 28H30L16 2Z" fill="currentColor" />
                <path d="M16 15.5L9.5 28H2L16 2V15.5Z" fill="rgba(0, 0, 0, 0.4)" />
              </svg>
            </div>
            <span className="brand-text">AAYUSH</span>
          </Link>
        </div>
        <div className="nav-center">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            <i className="ph ph-house"></i><span>Home</span>
          </Link>
          <Link to="/work" className={`nav-link ${location.pathname === '/work' ? 'active' : ''}`}>
            <i className="ph ph-briefcase"></i><span>Work</span>
          </Link>
          <Link to="/blogs" className={`nav-link ${location.pathname === '/blogs' ? 'active' : ''}`}>
            <i className="ph ph-pen-nib"></i><span>Blog</span>
          </Link>
          <Link to="/resume" className={`nav-link ${location.pathname === '/resume' ? 'active' : ''}`}>
            <i className="ph ph-file-text"></i><span>Resume</span>
          </Link>
        </div>
        <div className="divider"></div>
        <div className="nav-right">
          <div className="theme-switcher">
            <div className="current-theme" id="theme-toggle" onClick={toggleBlogsTheme}>
              <span id="themeIcon"><i className={`ph ${isBlogsLight ? 'ph-sun' : 'ph-moon'}`}></i></span>
              <span id="themeLabel">{isBlogsLight ? 'Day Mode' : 'Night Mode'}</span>
              <i className="ph ph-caret-down chevron"></i>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="glass-navbar">
      <div className="nav-left">
        <Link to="/" className="nav-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 32 32">
              <path d="M16 2L2 28H9.5L16 15.5L22.5 28H30L16 2Z" fill="currentColor" />
              <path d="M16 15.5L9.5 28H2L16 2V15.5Z" fill="rgba(0,0,0,0.2)" />
            </svg>
          </div>
          <span className="brand-text">AAYUSH</span>
        </Link>
      </div>
      <div className="nav-center">
        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
          <i className="ph ph-house"></i><span>Home</span>
        </Link>
        <Link to="/work" className={`nav-link ${location.pathname === '/work' ? 'active' : ''}`}>
          <i className="ph ph-briefcase"></i><span>Work</span>
        </Link>
        <Link to="/blogs" className={`nav-link ${location.pathname === '/blogs' ? 'active' : ''}`}>
          <i className="ph ph-pen-nib"></i><span>Blog</span>
        </Link>
        <Link to="/resume" className={`nav-link ${location.pathname === '/resume' ? 'active' : ''}`}>
          <i className="ph ph-file-text"></i><span>Resume</span>
        </Link>
      </div>
      <div className="divider"></div>
      <div className="nav-right">
        <div 
          className={`theme-switcher ${themeOpen ? 'open' : ''}`} 
          onClick={(e) => { e.stopPropagation(); setThemeOpen(!themeOpen); }}
        >
          <div className="current-theme" id="themeBtn">
            <span id="themeIcon"><i className={`ph ${selectedThemeObj.icon}`}></i></span>
            <span id="themeLabel">{selectedThemeObj.label}</span>
            <i className="ph ph-caret-down chevron"></i>
          </div>
          <div className="theme-dropdown" style={{ display: themeOpen ? 'block' : 'none' }}>
            {Object.entries(THEMES).map(([key, config]) => (
              <div 
                key={key}
                className={`theme-option ${currentTheme === key ? 'selected' : ''}`} 
                onClick={(e) => { e.stopPropagation(); applyTheme(key); }}
              >
                <i className={`ph ${config.icon}`}></i> {config.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

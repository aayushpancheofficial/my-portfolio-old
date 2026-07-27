import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { House, Briefcase, PenNib, FileText, Planet, CloudRain, Snowflake, Sun, Atom, CaretDown, TreeEvergreen } from '@phosphor-icons/react';
import { useTheme } from '../context/ThemeContext';

const Navbar: React.FC = () => {
  const { theme, setTheme, themes } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getThemeIcon = (themeId: string) => {
    switch (themeId) {
      case 'space': return <Planet />;
      case 'rain': return <CloudRain />;
      case 'snow': return <Snowflake />;
      case 'sun': return <Sun />;
      case 'dev': return <Atom />;
      case 'forest': return <TreeEvergreen />;
      default: return <Planet />;
    }
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: <House /> },
    { name: 'Work', path: '/work', icon: <Briefcase /> },
    { name: 'Blog', path: '/blog', icon: <PenNib /> },
    { name: 'Resume', path: '/resume', icon: <FileText /> },
  ];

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
        {navLinks.map((link) => (
          <NavLink 
            key={link.name} 
            to={link.path} 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {link.icon}
            <span>{link.name}</span>
          </NavLink>
        ))}
      </div>
      
      <div className="divider"></div>
      
      <div className="nav-right">
        <div 
          className={`theme-switcher ${dropdownOpen ? 'open' : ''}`} 
          id="themeSwitcher" 
          ref={dropdownRef}
        >
          <div 
            className="current-theme" 
            id="themeBtn" 
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <span id="themeIcon">{getThemeIcon(theme)}</span>
            <span id="themeLabel">{themes[theme].label}</span>
            <CaretDown className="chevron" weight="bold" />
          </div>
          
          <div className="theme-dropdown" id="themeDropdown">
            {(Object.keys(themes) as Array<keyof typeof themes>).map((themeKey) => (
              <div 
                key={themeKey}
                className={`theme-option ${theme === themeKey ? 'selected' : ''}`}
                onClick={() => {
                  setTheme(themeKey);
                  setDropdownOpen(false);
                }}
              >
                {getThemeIcon(themeKey)} {themes[themeKey].label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

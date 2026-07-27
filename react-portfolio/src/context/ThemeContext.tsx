import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

type ThemeType = 'space' | 'rain' | 'snow' | 'sun' | 'dev' | 'forest';

interface ThemeConfig {
  label: string;
  icon: React.ReactNode;
  type: 'image' | 'video' | 'code' | 'none';
  src?: string;
}

interface ThemeContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  themes: Record<ThemeType, ThemeConfig>;
}

const THEMES: Record<ThemeType, ThemeConfig> = {
  space: { label: 'Night Mode', icon: 'Planet', type: 'image', src: '/images/night.jpg' },
  rain: { label: 'Rain Mode', icon: 'CloudRain', type: 'image', src: '/images/rain.jpg' },
  snow: { label: 'Snow Mode', icon: 'Snowflake', type: 'video', src: '/videos/snow.mp4' },
  sun: { label: 'Sunny Mode', icon: 'Sun', type: 'video', src: '/videos/sunny.mp4' },
  forest: { label: 'Forest Mode', icon: 'TreeEvergreen', type: 'video', src: '/videos/1.mp4' },
  dev: { label: 'Dev Mode', icon: 'Atom', type: 'code', src: '' }
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeType>(() => {
    const saved = localStorage.getItem('aayush_theme') as ThemeType;
    return saved && THEMES[saved] ? saved : 'dev';
  });

  const setTheme = (newTheme: ThemeType) => {
    setThemeState(newTheme);
    localStorage.setItem('aayush_theme', newTheme);
  };

  useEffect(() => {
    const body = document.body;
    body.classList.remove('rain', 'snow', 'sun', 'dev', 'aurora', 'new', 'space');
    if (theme !== 'space') {
      body.classList.add(theme);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

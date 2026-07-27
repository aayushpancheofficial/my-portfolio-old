import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import AiPet from './components/AiPet';
import Home from './pages/Home';
import Work from './pages/Work';
import Blog from './pages/Blog';
import Resume from './pages/Resume';

import { ReactLenis } from 'lenis/react';
import './styles/css/common.css';
import './styles/css/home.css';

const ThemedBackground = () => {
  const { theme, themes } = useTheme();
  const config = themes[theme];

  return (
    <div id="dynamic-bg-container">
      <div className="bg-layer" id={`bg-${theme}`}>
        {config.type === 'video' ? (
          <video src={config.src} autoPlay muted loop playsInline />
        ) : config.type === 'image' ? (
          <img src={config.src} alt="background" />
        ) : config.type === 'code' ? (
          <canvas className="code-bg-canvas" id="sparkles-canvas"></canvas> // We can implement canvas later if needed
        ) : null}
      </div>
    </div>
  );
};

function App() {
  return (
    <ReactLenis root>
      <ThemeProvider>
        <ThemedBackground />
        <canvas id="rain-canvas"></canvas>
        <canvas id="snow-canvas"></canvas>
        <Router>
          <div className="page-wrapper">
          <Navbar />
          <AiPet />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/resume" element={<Resume />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  </ReactLenis>
  );
}

export default App;

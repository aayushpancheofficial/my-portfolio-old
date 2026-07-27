import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight, PaperPlaneTilt, LinkedinLogo, GithubLogo, YoutubeLogo, InstagramLogo, EnvelopeSimple, PinterestLogo, TwitterLogo, ArrowBendRightDown } from '@phosphor-icons/react';
import About from '../components/About';
import Skills from '../components/Skills';
import GithubContributions from '../components/GithubContributions';
import Dashboard from '../components/Dashboard';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  useEffect(() => {
    // We will initialize animations or pet here later
  }, []);

  const roles = ["Engineer", "Web Developer", "Animator", "Student"];
  const [roleText, setRoleText] = React.useState('');
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  useEffect(() => {
    let speed = isDeleting ? 40 : 80;
    const currentRole = roles[roleIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && roleText.length === currentRole.length) {
      speed = 3000;
      timeoutId = setTimeout(() => setIsDeleting(true), speed);
    } else if (isDeleting && roleText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      timeoutId = setTimeout(() => {}, 400); // Small pause before typing next word
    } else {
      timeoutId = setTimeout(() => {
        setRoleText(prev => isDeleting ? prev.slice(0, -1) : currentRole.slice(0, prev.length + 1));
      }, speed);
    }
    return () => clearTimeout(timeoutId);
  }, [roleText, isDeleting, roleIndex, roles]);

  return (
    <>
      <div className="hero-container">
        <div className="hero-left">
          <div className="avatar-wrapper">
            <div className="avatar-orbit-outer"></div>
            <div className="avatar-glow-ring"></div>
            <div className="avatar-inner">
              <img src="/images/profile pic.jpg" alt="Profile Picture" className="avatar-video" />
            </div>
          </div>
        </div>

        <div className="hero-center">
          <h1 className="hero-name stylish-font">AAYUSH PANCHE</h1>
          <h2 className="hero-subtitle">
            &lt; <span className="typewriter-text">{roleText}</span><span className="cursor">|</span> /&gt;
          </h2>
          <p className="hero-desc">
            I build creative and user-focused web experiences while continuously learning,
            experimenting and growing as a developer.
          </p>

          <div className="hero-info-row">
            <span className="info-item"><MapPin /> RAIPUR, CG</span>
            <span className="info-divider">|</span>
            <span className="info-item status-indicator"><span className="pulse-dot"></span> Available for Work</span>
          </div>

          <div className="hero-actions">
            <Link to="/work" className="hero-btn-action work-btn">
              View My Work <ArrowUpRight />
            </Link>
            <a href="#" id="hero-contact-btn" className="hero-btn-action contact-btn">
              <PaperPlaneTilt /> Contact Me
            </a>
          </div>

          <div id="music-card-widget" className="spotify-mini-card" title="Listen on Spotify">
            <i className="ph-fill ph-spotify-logo" title="View all tracks on Last.fm"></i>
            <div className="spotify-content">
              <span className="spotify-label">Now Playing &mdash;</span>
              <span id="track-name">Tera Hone Laga Hoon</span>
              <span id="track-artist-container" style={{ display: 'inline' }}> &bull; Pritam</span>
            </div>
            <div className="spotify-visuals">
              <i id="spotify-play-btn" className="ph-fill ph-play-circle"></i>
            </div>
          </div>

          <div className="social-row">
            <a href="https://www.linkedin.com/in/aayushpanche2005" className="social-btn" target="_blank" rel="noreferrer"><LinkedinLogo /></a>
            <a href="https://github.com/aayushpancheofficial" className="social-btn" target="_blank" rel="noreferrer"><GithubLogo /></a>
            <a href="https://youtube.com/@analyca5?si=iyAcopOR0A4UPEs9" className="social-btn" target="_blank" rel="noreferrer"><YoutubeLogo /></a>
            <a href="https://www.instagram.com/iam_aayush005/" className="social-btn" target="_blank" rel="noreferrer"><InstagramLogo /></a>
            <a href="mailto:aayushpanche135@gmail.com" className="social-btn"><EnvelopeSimple /></a>
            <a href="https://pin.it/324Leur2D" className="social-btn" target="_blank" rel="noreferrer"><PinterestLogo /></a>
            <a href="https://x.com/iam_aayush005" className="social-btn" target="_blank" rel="noreferrer"><TwitterLogo /></a>
          </div>
        </div>

        <div className="hero-right">
          <div className="character-wrapper">
            <img src="/images/magic.png" alt="3D Avatar" className="character-img" />
            <div className="hologram-code">
              <div id="hologram-text"></div>
            </div>
            <div className="tech-stack-hologram">
              <div className="tech-item" style={{ '--i': 1 } as React.CSSProperties}><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" /></div>
              <div className="tech-item" style={{ '--i': 2 } as React.CSSProperties}><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" /></div>
              <div className="tech-item" style={{ '--i': 3 } as React.CSSProperties}><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JS" /></div>
              <div className="tech-item" style={{ '--i': 4 } as React.CSSProperties}><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" /></div>
              <div className="tech-item" style={{ '--i': 5 } as React.CSSProperties}><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" /></div>
            </div>
            <div className="floating-text">
              <span>Welcome</span>
              <ArrowBendRightDown />
            </div>
            <div className="particle p1"></div>
            <div className="particle p2"></div>
            <div className="particle p3"></div>
          </div>
        </div>
      </div>
      
      {/* More components will be added here (Skills, GitHub, etc.) */}
      <About />
      <Skills />
      <GithubContributions />
      <Dashboard />
      <Footer />
    </>
  );
};

export default Home;
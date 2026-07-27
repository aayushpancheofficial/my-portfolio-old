import React, { useEffect } from 'react';
import TypeWriter from '../components/home/TypeWriter';
import SpotifyWidget from '../components/home/SpotifyWidget';
import BentoTasks from '../components/home/BentoTasks';
import BentoClock from '../components/home/BentoClock';
import BentoCalendar from '../components/home/BentoCalendar';
import BentoQuotes from '../components/home/BentoQuotes';
import AboutSection from '../components/home/AboutSection';

function Home() {
  useEffect(() => {
    // Simple Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('show-scroll');
        else entry.target.classList.remove('show-scroll');
      });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.hidden-scroll, .hidden-scroll-left, .hidden-scroll-right, .hidden-scroll-up');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <div className="hero-container">
        <div className="hero-left">
          <div className="avatar-wrapper">
            <img src="/images/profile pic.jpg" alt="Profile Picture" className="avatar-video" />
          </div>
        </div>
        <div className="hero-center">
          <h1 className="hero-name">Aayush Panche</h1>
          <TypeWriter />
          <p className="hero-desc">I build creative and user-focused web experiences while continuously learning, experimenting and growing as a developer.</p>
          <div className="hero-location"><i className="ph ph-map-pin"></i> Raipur, CG</div>
          <SpotifyWidget />
          <div className="social-row">
            <a href="https://www.linkedin.com/in/aayushpanche2005" className="social-btn" target="_blank" rel="noreferrer"><i className="ph ph-linkedin-logo"></i></a>
            <a href="https://github.com/aayushpancheofficial" className="social-btn" target="_blank" rel="noreferrer"><i className="ph ph-github-logo"></i></a>
            <a href="https://youtube.com/@analyca5?si=iyAcopOR0A4UPEs9" className="social-btn" target="_blank" rel="noreferrer"><i className="ph ph-youtube-logo"></i></a>
            <a href="https://www.instagram.com/iam_aayush005/" className="social-btn" target="_blank" rel="noreferrer"><i className="ph ph-instagram-logo"></i></a>
            <a href="mailto:aayushpanche135@gmail.com" className="social-btn"><i className="ph ph-envelope-simple"></i></a>
            <a href="https://pin.it/324Leur2D" className="social-btn" target="_blank" rel="noreferrer"><i className="ph ph-pinterest-logo"></i></a>
          </div>
        </div>
        <div className="hero-right">
          <div className="character-wrapper">
            <img src="/images/magic.png" alt="3D Avatar" className="character-img" />
            <div className="hologram-code">
              <div id="hologram-text"></div>
            </div>
            <div className="tech-stack-hologram">
              <div className="tech-item" style={{"--i": 1}}><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" /></div>
              <div className="tech-item" style={{"--i": 2}}><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" /></div>
              <div className="tech-item" style={{"--i": 3}}><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JS" /></div>
              <div className="tech-item" style={{"--i": 4}}><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" /></div>
              <div className="tech-item" style={{"--i": 5}}><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" /></div>
            </div>
            <div className="floating-text">
              <span>welcome ji</span>
              <i className="ph ph-arrow-bend-right-down"></i>
            </div>
            <div className="particle p1"></div>
            <div className="particle p2"></div>
            <div className="particle p3"></div>
          </div>
        </div>
      </div>

      <section className="work-section hidden-scroll-up" id="experience">
        <div className="content-wrapper">
          <h2 className="section-title">Experience</h2>
          <div className="experience-list-wrapper">
            <div className="experience-list locked-blur">
              <div className="exp-item">
                <div className="exp-left">
                  <div className="exp-company">Techno</div>
                  <div className="exp-role">Vocational Training</div>
                </div>
                <div className="exp-right">
                  <div className="exp-date">2026</div>
                  <div className="exp-loc">On-Site</div>
                </div>
              </div>
              <div className="exp-item">
                <div className="exp-left">
                  <div className="exp-company">Freelance</div>
                  <div className="exp-role">Web Developer & Animator</div>
                </div>
                <div className="exp-right">
                  <div className="exp-date">2025</div>
                  <div className="exp-loc">Remote</div>
                </div>
              </div>
            </div>
            <div className="blur-plate"></div>
            <div className="coming-soon-overlay">
              <i className="ph ph-lock-key"></i>
              <span>Experience Locked</span>
              <p>Building the foundation for future brilliance.</p>
            </div>
          </div>
          <div className="show-all-container">
            <button className="show-all-btn" id="show-exp-btn">Show all work experiences <i className="ph ph-arrow-right"></i></button>
          </div>
        </div>
      </section>

      <section className="blog-section hidden-scroll-up" id="latest-blogs">
        <div className="content-wrapper">
          <h2 className="section-title">Blog</h2>
          <div className="blog-list" id="latest-blog-list">
            <div className="loading-blogs" style={{gridColumn: '1 / -1', textAlign: 'center', color: 'rgba(255,255,255,0.6)', padding: '20px'}}>
              <i className="ph ph-circle-notch spinner" style={{fontSize: '1.8rem', display: 'block', margin: '0 auto 10px auto', animation: 'spin 1s linear infinite'}}></i>
              Loading latest notes...
            </div>
          </div>
          <div className="show-all-container">
            <a href="/blogs" className="show-all-btn">Show all blogs <i className="ph ph-arrow-right"></i></a>
          </div>
        </div>
      </section>

      <section className="skills-section hidden-scroll-up" id="skills">
        <div className="content-wrapper">
          <div className="skills-header">
            <h2 className="section-title">Skills</h2>
            <p className="skills-subtitle">My arsenal of execution.</p>
          </div>
          <div className="skills-visual-container">
            <div className="glow-beam"></div>
            <div className="skills-cloud">
              <div className="skill-pill" style={{"--i":1}}><span>C</span></div>
              <div className="skill-pill" style={{"--i":2}}><span>C++</span></div>
              <div className="skill-pill" style={{"--i":3}}><span>Java</span></div>
              <div className="skill-pill" style={{"--i":4}}><span>Python</span></div>
              <div className="skill-pill" style={{"--i":5}}><span>HTML</span></div>
              <div className="skill-pill" style={{"--i":6}}><span>CSS</span></div>
              <div className="skill-pill" style={{"--i":7}}><span>JavaScript</span></div>
              <div className="skill-pill" style={{"--i":8}}><span>React</span></div>
              <div className="skill-pill" style={{"--i":10}}><span>Git</span></div>
              <div className="skill-pill" style={{"--i":11}}><span>GitHub</span></div>
            </div>
          </div>
        </div>
      </section>

      <AboutSection />

      <section className="bento-container hidden-scroll-up">
        <div className="bento-grid">
          <div className="bento-item bento-spotify">
            <div className="bento-glass">
              <iframe data-testid="embed-iframe" style={{borderRadius:"24px"}}
                src="https://open.spotify.com/embed/playlist/7llZDWkmz7JsHn5nIWiPP7?utm_source=generator" width="100%"
                height="100%" frameBorder="0" allowFullScreen=""
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"></iframe>
            </div>
          </div>
          <BentoTasks />
          <BentoQuotes />
          <BentoClock />
          <BentoCalendar />
        </div>
      </section>
    </>
  );
}

export default Home;

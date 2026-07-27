import React, { useEffect } from 'react';
import BentoQuotes from '../components/home/BentoQuotes';
import { initBlogs } from '../utils/blogsLogic';

function Blogs() {
  useEffect(() => {
    let cleanup = () => {};
    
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
    
    Promise.all([
      loadScript('https://cdn.jsdelivr.net/npm/marked/marked.min.js'),
    ]).then(() => {
      // Small timeout to ensure DOM elements are fully painted
      setTimeout(() => {
        cleanup = initBlogs();
      }, 300);
    });

    return () => {
      if (cleanup && typeof cleanup === 'function') cleanup();
    };
  }, []);

  return (
    <>
      <section className="moco-hero" id="parallax-scene">
          <div className="parallax-layer" data-depth="0.05"><img src="/images/charry w.jpg" alt="Background" /></div>
          <div className="parallax-layer" data-depth="0.10"><img src="/images/foreground-back.webp" alt="Foreground Back" /></div>
          <div className="parallax-layer running-text-layer" data-depth="0.18">
              <div className="running-track">
                  <span>MY JOURNEY</span><span>MY JOURNEY</span><span>MY JOURNEY</span><span>MY JOURNEY</span><span>MY JOURNEY</span><span>MY JOURNEY</span><span>MY JOURNEY</span><span>MY JOURNEY</span>
              </div>
          </div>
          <div className="parallax-layer layer-manny" data-depth="0.30"><img src="/images/manny.webp" alt="Manny" /></div>
          <div className="parallax-layer layer-luna" data-depth="0.40"><img src="/images/luna.webp" alt="Luna" /></div>
          <div className="hero-text-layer parallax-layer" data-depth="0.45">
              <div className="hero-content">
                  <h1 className="main-title">BLOGS</h1>
              </div>
          </div>
          <div className="parallax-layer animated-char" data-depth="0.75"><img src="/images/blogs.png" alt="Blogs Character" /></div>
          <div className="parallax-layer layer-fg-front" data-depth="1.0"><img src="/images/foreground-front.webp" alt="Foreground Front" /></div>
      </section>

      <main className="blogs-section">
          <div className="blog-header-container reveal-up">
              <h2>Blog</h2>
              <p>Thoughts, tutorials, and insights on engineering, animation, and web development.</p>
              <div className="categories-wrapper">
                  <button className="category-pill active" data-filter="All">All</button>
                  <button className="category-pill" data-filter="Notes">Notes</button>
                  <button className="category-pill" data-filter="Personal">Personal</button>
              </div>
          </div>
          <div className="blog-grid" id="blogGrid"></div>
      </main>

      <div id="blogModal" className="blog-modal">
          <div className="modal-glass">
              <button className="close-modal" id="closeModal"><i className="ph ph-x"></i></button>
              <div className="modal-header">
                  <div id="modalDate" className="blog-date"></div>
                  <h2 id="modalTitle"></h2>
              </div>
              <div id="modalBody" className="modal-body"></div>
          </div>
      </div>

      <section className="global-quote-section">
          <BentoQuotes />
      </section>
    </>
  );
}

export default Blogs;
